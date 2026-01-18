using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Implementations.Repository;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class JobService:IJobService
    {
        private readonly IJobRepository _repository;
        private readonly ISkillRepository _skillRepository;
        private readonly ICategoryRepository _categoryRepository;

        public JobService(
            IJobRepository repository,
            ISkillRepository skillRepository,
            ICategoryRepository categoryRepository)
        {
            _repository = repository;
            _skillRepository = skillRepository;
            _categoryRepository = categoryRepository;
        }
        public async Task<IReadOnlyList<GetJobItemDto>> GetAllAsync()
        {
            IReadOnlyList<Job> jobs=await _repository.GetAllAsync(includes:nameof(Job.Category));
            IReadOnlyList<GetJobItemDto> jobItemDtos = jobs.Select(j => new GetJobItemDto(
                Id: j.Id,
                Name: j.Name,
                MinSalary: j.MinSalary,
                MaxSalary: j.MaxSalary,
                Expertise: j.Expertise.ToString(),
                Range: j.Range.ToString(),
                CategoryName: j.Category.Name

                )).ToList();


//burda bizde sadece datalari gostermir neden ola biler?
//record yerine class yazmisan ondandir.
            return jobItemDtos;
        }

        public async Task<GetJobDto> GetByIdAsync(long id)
        {
            Job job = await _repository.GetByIdAsync(id,includes:["JobSkill.Skill",nameof(job.Category)]);
            if(job is null)
            {
                throw new Exception("This entity does not exists");
            }
            GetJobDto jobDto= new(
                job.Id,
                job.Name,
                job.Description,
                job.Range.ToString(),
                job.MinSalary,
                job.MaxSalary,
                job.Expertise.ToString(),
                job.Type.ToString(),
                job.Experience,
                job.Category.Name,
                job.JobSkill.Select(js=>new GetSkillInCategoryDto
                (
                    Id:js.Skill.Id,
                    Name:js.Skill.Name
                )).ToList()
                );

       
            return jobDto;
        }

public async Task CreateAsync(PostJobDto jobDto)
        {

            bool resultName=await _repository.AnyAsync(j=>j.Name== jobDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }

            if (!Enum.IsDefined(typeof(SalaryRange), jobDto.Range))
                throw new Exception("This RangeType  not found");

            if (!Enum.IsDefined(typeof(Expertise), jobDto.Expertise))
                throw new Exception("This ExpertiseType not found");

            if (!Enum.IsDefined(typeof(JobType), jobDto.JobType))
                throw new Exception("This JobType not found");

           IReadOnlyList<Skill> existingSkills =await _skillRepository.GetAllAsync(s => jobDto.SkillIds.Contains(s.Id));
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");

            var resultCategory =await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
           if (!resultCategory)
                throw new Exception("This Category not found");



            Job job = new()
            {
                Name = jobDto.Name,
                Description = jobDto.Description,
                Range = (SalaryRange)jobDto.Range,
                MinSalary = jobDto.minSalary,
                MaxSalary = jobDto.maxSalary,
                Expertise = (Expertise)jobDto.Expertise,
                Type = (JobType)jobDto.JobType,
                Experience = jobDto.Experience,
                CategoryId=jobDto.CategoryId,
                JobSkill = jobDto.SkillIds.Select(si => new JobSkill
                {
                    SkillId = si
                }).ToList()

            };

            _repository.Create(job);
            await _repository.SaveChangesAsync();
        }
    }
}

