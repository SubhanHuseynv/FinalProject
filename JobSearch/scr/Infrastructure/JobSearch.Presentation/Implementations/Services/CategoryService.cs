using AutoMapper;
using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Category;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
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
        private readonly IWebHostEnvironment _env;

        public CategoryService(
            ICategoryRepository repository,
            IMapper mapper,
            IWebHostEnvironment env)
        {
            _repository = repository;
            _mapper = mapper;
           _env = env;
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
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }

            Category category = new Category()
            {
                Name = categoryDto.Name,
                Image =await categoryDto.Image.CreateFileAsync(_env.WebRootPath,"assets","images","jobCategories")
            };

            _repository.Create(category);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(PutCategoryDto categoryDto,long id)
        {

            if (categoryDto.Image is not null)
            {
                if (!categoryDto.Image.FileValidateType("image/"))
                    throw new Exception("This file type is not true");

                if (!categoryDto.Image.FileValidateSize(3, Utilities.Enums.FileSize.MB))
                    throw new Exception("This file size is not true");
            }

            Category existed=await _repository.GetByIdAsync(id, nameof(Category.Jobs));
            if (existed == null)
            {
                throw new Exception("This entity does not exists");
            }

            bool resultName = await _repository.AnyAsync(c => c.Name == categoryDto.Name && c.Id != id);
            if (resultName)
            {
                throw new Exception("This entity already exists");
            }
            if(categoryDto.Image is not null)
            {
                existed.Image.DeleteFile(_env.WebRootPath, "assets", "images", "jobCategories");
                existed.Image =await categoryDto.Image.CreateFileAsync(_env.WebRootPath, "assets", "images", "jobCategories");
            }

          _repository.Update(_mapper.Map(categoryDto, existed));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            Category existed= await _repository.GetByIdAsync(id);
            if(existed is null)
            {
                throw new Exception("Entity does not found");
            }
            existed.Image.DeleteFile(_env.WebRootPath, "assets", "images", "jobCategories");

            _repository.Delete(existed);
           await _repository.SaveChangesAsync();
        }

      
    }
}
