using AutoMapper;
using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Category;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CategoryService:ICategoryService
    {
        private readonly ICategoryRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICloudinaryFileService _fileService;

        public CategoryService(
            ICategoryRepository repository,
            IMapper mapper,
            ICloudinaryFileService fileService) 
        {
            _repository = repository;
            _mapper = mapper;
            _fileService = fileService;
        }

        public async Task<IReadOnlyList<GetCategoryItemDto>> GetAllAsync(int page, int take)
        {
            IReadOnlyList<Category> categories = await _repository.GetAllAsync(
                sort: a => a.Name,
                page: page,
                take: take,
                includes: nameof(Category.Jobs));

           return _mapper.Map<IReadOnlyList<GetCategoryItemDto>>(categories);
        }

        public async Task<GetCategoryDto> GetByIdAsync(long Id)
        {

            Category category= await _repository.GetByIdAsync(Id,nameof(Category.Jobs));
            if(category == null)
            {
                throw new Exception("This entity does not exists");
            }
            GetCategoryDto categoryDto = _mapper.Map<GetCategoryDto>(category);
            return categoryDto;
        }

        public async Task CreateAsync(PostCategoryDto categoryDto)
        {
            if (categoryDto.Image is not null)
            {
                if (!categoryDto.Image.FileValidateType("image/"))
                    throw new Exception("This file type is not true");

                if (!categoryDto.Image.FileValidateSize(3, Utilities.Enums.FileSize.MB))
                    throw new Exception("This file size is not true");
            }


            bool resultName=await _repository.AnyAsync(c=>c.Name==categoryDto.Name);
            if (resultName) throw new Exception("This entity name already exists");

            var uploadImage = await _fileService.AddImageAsync(categoryDto.Image);
            Category category = new Category()
            {
                PublicId = uploadImage.PublicId,
                SecureUrl  = uploadImage.SecureUrl,
                Image = uploadImage.FileName
            };

            category = _mapper.Map(categoryDto, category);
            _repository.Create(category);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(PutCategoryDto categoryDto,long id)
        {

            if (categoryDto.Image is not null)
            {
                if (!categoryDto.Image.FileValidateType("image/"))
                    throw new Exception("File type is not true");

                if (!categoryDto.Image.FileValidateSize(3,FileSize.MB))
                    throw new Exception("File size is not true");
            }

            Category existed=await _repository.GetByIdAsync(id, nameof(Category.Jobs));
            if (existed == null) throw new Exception("This entity does not exists");

            bool resultName = await _repository.AnyAsync(c => c.Name == categoryDto.Name && c.Id != id);
            if (resultName) throw new Exception("This entity already exists");

            if(categoryDto.Image is not null)
            {
                var uploadImage = await _fileService.AddImageAsync(categoryDto.Image);

                if(existed.PublicId is not null && !string.IsNullOrEmpty(existed.PublicId))
                    await _fileService.DeleteImageAsync(existed.PublicId);

                existed.Image = uploadImage.FileName;
                existed.SecureUrl = uploadImage.SecureUrl;
                existed.PublicId = uploadImage.PublicId;
            }

          _repository.Update(_mapper.Map(categoryDto, existed));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            Category existed= await _repository.GetByIdAsync(id);
            if(existed is null) throw new Exception("Entity does not found");

            if (existed.PublicId is not null && !string.IsNullOrEmpty(existed.PublicId))
                await _fileService.DeleteImageAsync(existed.PublicId);

            _repository.Delete(existed);
           await _repository.SaveChangesAsync();
        }

      
    }
}
