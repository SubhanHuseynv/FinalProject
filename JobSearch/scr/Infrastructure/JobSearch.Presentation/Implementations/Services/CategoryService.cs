using AutoMapper;
using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Category;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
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

        public CategoryService(ICategoryRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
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
            bool resultName=await _repository.AnyAsync(c=>c.Name==categoryDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }

            _repository.Create(_mapper.Map<Category>(categoryDto));
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(PutCategoryDto categoryDto,long id)
        {
           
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

            _repository.Delete(existed);
           await _repository.SaveChangesAsync();
        }

      
    }
}
