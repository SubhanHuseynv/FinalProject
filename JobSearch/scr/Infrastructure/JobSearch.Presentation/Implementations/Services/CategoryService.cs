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
        private readonly ISkillRepository _skillRepository;

        public CategoryService(ICategoryRepository repository,ISkillRepository skillRepository)
        {
            _repository = repository;
            _skillRepository = skillRepository;
        }


        public async Task<IReadOnlyList<GetCategoryItemDto>> GetAllAsync(int page, int take)
        {
            //demeli bizde birde paging olacaq ki oda function olmayacaq 
            //hansi sehifedesen,nece - nece gotursun

            IReadOnlyList<Category> categories = await _repository.GetAllAsync(
                sort:a=>a.Name,
                page:page,
                take:take,
                includes:nameof(Category.Jobs));
            return categories.Select(c => new GetCategoryItemDto
            (Id: c.Id,
             Name: c.Name,
             JobCount: c.Jobs.Count)
            ).ToList();
        }
        public async Task<GetCategoryDto> GetByIdAsync(long Id)
        {
           
            Category category= await _repository.GetByIdAsync(Id,nameof(Category.Jobs),"CategorySkill.Skill");
            if(category == null)
            {
                throw new Exception("This entity does not exists");
            }
            GetCategoryDto getCategory = new(
                category.Id,
                category.Name,
                category.Jobs.Select(j => new GetJobInCategoryDto
                (
                    Id: j.Id,
                    Name: j.Name
                )).ToList(),
                category.CategorySkill.Select(cs => new GetSkillInCategoryDto(cs.Skill.Id, cs.Skill.Name)).ToList());
            return getCategory;
              
        }

       

        public async Task CreateAsync(PostCategoryDto categoryDto)
        {
            bool resultName=await _repository.AnyAsync(c=>c.Name==categoryDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }




            var existingSkills = await _skillRepository.GetAllAsync(skill => categoryDto.SkillIds.Contains(skill.Id));
            if(existingSkills.Count != categoryDto.SkillIds.Count)
            {
                throw new Exception("This skill not found");
            }





            Category category = new()
            {
                Name= categoryDto.Name,
                CategorySkill=categoryDto.SkillIds.Select(si => new CategorySkill
                {
                    SkillId = si
                }).ToList()
            };

            _repository.Create(category);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(PutCategoryDto categoryDto,long id)
        {
           
            Category existed=await _repository.GetByIdAsync(id,"CategorySkill.Skill");
            if (existed == null)
            {
                throw new Exception("This entity does not exists");
            }

            bool resultName = await _repository.AnyAsync(c => c.Name == categoryDto.Name && c.Id != id);
            if (resultName)
            {
                throw new Exception("This entity already exists");
            }


            var existingSkills = await _skillRepository.GetAllAsync(skill => categoryDto.SkillIds.Contains(skill.Id));
            if (existingSkills.Count != categoryDto.SkillIds.Count)
            {
                throw new Exception("This skill not found");
            }




            existed.Name = categoryDto.Name;

            var existingSkillIds = existed.CategorySkill
                                          .Select(cs => cs.SkillId)
                                          .ToList();






            var newSkillIds = categoryDto.SkillIds;

            var skillsToRemove = existed.CategorySkill
                .Where(cs => !newSkillIds.Contains(cs.SkillId))
                .ToList();

            foreach (var skill in skillsToRemove)
            {
                existed.CategorySkill.Remove(skill);
            }

            var skillsToAdd = newSkillIds
                .Where(skillId => !existingSkillIds.Contains(skillId))
                .ToList();

            foreach (var skillId in skillsToAdd)
            {
                existed.CategorySkill.Add(new CategorySkill
                {
                    CategoryId = existed.Id,
                    SkillId = skillId
                });
            }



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
