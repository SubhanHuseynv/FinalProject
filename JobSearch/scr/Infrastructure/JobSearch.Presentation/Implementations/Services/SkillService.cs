using AutoMapper;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class SkillService:ISkillService
    {
        private readonly ISkillRepository _repository;
        private readonly IMapper _mapper;

        public SkillService(ISkillRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }


        public async Task<IReadOnlyList<GetSkillItemDto>> GetAllAsync()
        {
            IReadOnlyList<Skill> jobs=await _repository.GetAllAsync();
            return _mapper.Map<IReadOnlyList<GetSkillItemDto>>(jobs);
        }
        public async Task<GetSkillDto> GetByIdAsync(long id)
        {
            Skill skill =await _repository.GetByIdAsync(id);
            if (skill == null)
                throw new Exception("This entity not found");
            return _mapper.Map<GetSkillDto>(skill); 
        }
        public async Task CreateAsync(PostSkillDto skillDto)
        {
            bool resultName=await _repository.AnyAsync(c=>c.Name==skillDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }

             _repository.Create(_mapper.Map<Skill>(skillDto));
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(long Id,PutSkillDto skillDto)
        {
            Skill skill=await _repository.GetByIdAsync(Id);
            if (skill is null) 
                throw new Exception($"This entity do not exists");

            bool resultName = await _repository.AnyAsync(c => c.Name == skillDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }

            _repository.Update(_mapper.Map(skillDto,skill));
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            Skill skill = await _repository.GetByIdAsync(id);
            if (skill is null)
                throw new Exception("This entity not found");

            _repository.Delete(skill);
            await _repository.SaveChangesAsync();
        }
    }
}
