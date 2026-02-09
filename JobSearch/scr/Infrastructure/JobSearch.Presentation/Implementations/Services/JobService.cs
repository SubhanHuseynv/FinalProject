using AutoMapper;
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
    internal class JobService : IJobService
    {
        private readonly IMapper _mapper;
        private readonly IJobRepository _repository;
        private readonly ISkillRepository _skillRepository;
        private readonly ICategoryRepository _categoryRepository;
        private readonly IEmployerRepository _employerRepository;

        public JobService(
            IMapper mapper,
            IJobRepository repository,
            ISkillRepository skillRepository,
            ICategoryRepository categoryRepository,
            IEmployerRepository employerRepository)
        {
            _mapper = mapper;
            _repository = repository;
            _skillRepository = skillRepository;
            _categoryRepository = categoryRepository;
            _employerRepository = employerRepository;
        }
        public async Task<IReadOnlyList<GetJobItemDto>> GetAllAsync(int page,int take)
        {
            IReadOnlyList<Job> jobs = await _repository
                .GetAllAsync(
                take:take,
                isDesc:true,
                page:page,
                includes: [nameof(Job.Category),"Employer.City.Country"],
                sort:c=>c.CreatedAt);

            return _mapper.Map<IReadOnlyList<GetJobItemDto>>(jobs);
        }

        public async Task<GetJobDto> GetByIdAsync(long id)
        {
            Job job = await _repository.GetByIdAsync(id, includes: ["JobSkill.Skill", nameof(job.Category), "Employer.City.Country","Employer.AppUser"]);
            if (job is null)
            {
                throw new Exception("This entity does not exists");
            }

            return _mapper.Map<GetJobDto>(job);
        }

        public async Task CreateAsync(PostJobDto jobDto)
        {

            if (!Enum.IsDefined(typeof(SalaryRange), jobDto.Range))
                throw new Exception("This RangeType  not found");

            if (!Enum.IsDefined(typeof(Expertise), jobDto.Expertise))
                throw new Exception("This ExpertiseType not found");

            if (!Enum.IsDefined(typeof(JobType), jobDto.JobType))
                throw new Exception("This JobType not found");

            bool result = await _employerRepository.AnyAsync(c => c.Id == jobDto.EmployerUserId);
            if (!result)
                throw new Exception("This employer not fuond");


            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync(filter:s => jobDto.SkillIds.Contains(s.Id));
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");



            _repository.Create(_mapper.Map<Job>(jobDto));
            await _repository.SaveChangesAsync();
        }


        public async Task UpdateAsync(long id, PutJobDto jobDto)
        {
            if (!Enum.IsDefined(typeof(SalaryRange), jobDto.Range))
                throw new Exception("This RangeType  not found");

            if (!Enum.IsDefined(typeof(Expertise), jobDto.Expertise))
                throw new Exception("This ExpertiseType not found");

            if (!Enum.IsDefined(typeof(JobType), jobDto.JobType))
                throw new Exception("This JobType not found");

            Job job = await _repository.GetByIdAsync(id, includes: ["JobSkill.Skill", nameof(job.Category), "Employer.City.Country"]);
            if (job == null)
                throw new Exception("This job not found");

            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync(s => jobDto.SkillIds.Contains(s.Id));
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");

            bool result = await _employerRepository.AnyAsync(c => c.Id == jobDto.EmployerUserId);
            if (!result)
                throw new Exception("This employer not fuond");

            _repository.Update(_mapper.Map(jobDto,job));
            await _repository.SaveChangesAsync();

        }
        public async Task DeleteAsync(long id)
        {
            Job existed=await _repository.GetByIdAsync(id);
            if(existed is null)
            {
                throw new Exception("This entity not found");
            }

            _repository.Delete(existed);
            await _repository.SaveChangesAsync();
        }
    }

}

