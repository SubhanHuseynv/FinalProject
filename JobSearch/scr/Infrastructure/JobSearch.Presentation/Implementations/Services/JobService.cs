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
        private readonly ICountryRepository _countryRepository;
        private readonly ICityRepository _cityRepository;

        public JobService(
            IMapper mapper,
            IJobRepository repository,
            ISkillRepository skillRepository,
            ICategoryRepository categoryRepository,
            ICountryRepository countryRepository,
            ICityRepository cityRepository)
        {
            _mapper = mapper;
            _repository = repository;
            _skillRepository = skillRepository;
            _categoryRepository = categoryRepository;
            _countryRepository = countryRepository;
            _cityRepository = cityRepository;
        }
        public async Task<IReadOnlyList<GetJobItemDto>> GetAllAsync()
        {
            IReadOnlyList<Job> jobs = await _repository
                .GetAllAsync(includes: [nameof(Job.Category), nameof(Job.Country), nameof(Job.City)]);

            return _mapper.Map<IReadOnlyList<GetJobItemDto>>(jobs);
        }

        public async Task<GetJobDto> GetByIdAsync(long id)
        {
            Job job = await _repository.GetByIdAsync(id, includes: ["JobSkill.Skill", nameof(job.Category), nameof(Job.Country), nameof(Job.City)]);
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



            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync(s => jobDto.SkillIds.Contains(s.Id));
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");

            bool resultCountry = await _countryRepository.AnyAsync(j => j.Id == jobDto.CountryId);
            if (!resultCountry)
                throw new Exception("This Country not found");

            bool resultCity = await _cityRepository.AnyAsync(j => j.Id == jobDto.CityId);
            if (!resultCity)
                throw new Exception("This city does not exists");

            _repository.Create(_mapper.Map<Job>(jobDto));
            await _repository.SaveChangesAsync();
        }


        public async Task UpdateAsync(long id, PutJobDto jobDto)
        {
            Job job = await _repository.GetByIdAsync(id,nameof(Job.JobSkill));
            if (job == null)
                throw new Exception("This job not found");


            if (!Enum.IsDefined(typeof(SalaryRange), jobDto.Range))
                throw new Exception("This RangeType  not found");

            if (!Enum.IsDefined(typeof(Expertise), jobDto.Expertise))
                throw new Exception("This ExpertiseType not found");

            if (!Enum.IsDefined(typeof(JobType), jobDto.JobType))
                throw new Exception("This JobType not found");

            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync(s => jobDto.SkillIds.Contains(s.Id));
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");

            bool resultCountry = await _countryRepository.AnyAsync(j => j.Id == jobDto.CountryId);
            if (!resultCountry)
                throw new Exception("This Country not found");

            bool resultCity = await _cityRepository.AnyAsync(j => j.Id == jobDto.CityId);
            if (!resultCity)
                throw new Exception("This city does not exists");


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

