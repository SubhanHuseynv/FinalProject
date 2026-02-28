using AutoMapper;
using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Application.Utilities.Enums;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;

using System.Linq.Expressions;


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
        public async Task<GetJobsResponseDto> GetAllAsync(JobQuery query)
        {
            var filters = new List<Expression<Func<Job, bool>>>();
            if (query.Keyword is not null)
            {
                filters.Add(j => j.Name.Contains(query.Keyword) ||
                j.Description.Contains(query.Keyword) ||
                j.Category.Name.Contains(query.Keyword));
            }
            if (query.CategoryId is not null)
            {
                filters.Add(j => j.CategoryId == query.CategoryId);
            }
            if (query.JobType is not null)
            {
                var validTypes = query.JobType
                    .Where(v => Enum.IsDefined(typeof(JobType), v))
                    .Select(v => (JobType)v)
                    .ToList();

                if (validTypes.Count > 0)
                    filters.Add(j => validTypes.Contains(j.Type));
            }
            if (query.Experience is not null)
            {
                var validTypes = query.Experience
                    .Where(v => Enum.IsDefined(typeof(Expertise), v))
                    .Select(v => (Expertise)v)
                    .ToList();

                if (validTypes.Count > 0)
                    filters.Add(j => validTypes.Contains(j.Expertise));
            }
            if (query.CountryId is not null)
            {
                filters.Add(j => j.Employer.City.CountryId == query.CountryId);
            }
            if (query.CityId is not null)
            {
                filters.Add(j => j.Employer.CityId == query.CityId);
            }

            if(query.EmployerId > 0)
            {
                filters.Add(j=>j.EmployerUserId ==  query.EmployerId);
            }
            filters.Add(j => j.MinSalary >= query.minSalary);
            filters.Add(j => j.MaxSalary <= query.maxSalary);


            Expression<Func<Job, object>>? sort = j => j.CreatedAt;
            bool isDesc = true;

            switch (query.Sort)
            {
                case JobSort.Newest:
                    sort = j => j.CreatedAt;
                    isDesc = true;
                    break;
                case JobSort.Oldest:
                    sort = j => j.CreatedAt;
                    isDesc = false;
                    break;
                case JobSort.MinSalary:
                    sort = j => j.MinSalary;
                    isDesc = false;
                    break;

                case JobSort.MaxSalary:
                    sort = j => j.MaxSalary;
                    isDesc = true;
                    break;
            }


            IReadOnlyList<Job> jobs = await _repository
                .GetAllAsync(
                    take: query.take,
                    isDesc: isDesc,
                    page: query.page,
                    includes: [nameof(Job.Category), nameof(Job.Employer), "Employer.City", "Employer.City.Country", "Employer.AppUser"],
                    sort: sort,
                    filters: filters
                );

           

            int totalCount = await _repository.GetCountAsync(filters);

            return new GetJobsResponseDto
            (
                Items : _mapper.Map<IReadOnlyList<GetJobItemDto>>(jobs),
                TotalCount : totalCount
            );
        }

        public async Task<GetJobDto> GetByIdAsync(long id)
        {
            Job job = await _repository.GetByIdAsync(id, includes: ["JobSkill.Skill", nameof(Job.Category), nameof(Job.Employer), "Employer.City", "Employer.City.Country", "Employer.AppUser"]);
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

            if (!Enum.IsDefined(typeof(EnglishFluency), jobDto.English))
                throw new Exception("This English fluency not found");

            bool result = await _employerRepository.AnyAsync(c => c.Id == jobDto.EmployerUserId);
            if (!result)
                throw new Exception("This employer not fuond");


            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync(filters: [s => jobDto.SkillIds.Contains(s.Id)]);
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

            if (!Enum.IsDefined(typeof(EnglishFluency), jobDto.English))
                throw new Exception("This English fluency not found");

            Job job = await _repository.GetByIdAsync(id, includes: ["JobSkill.Skill", nameof(job.Category), "Employer.City.Country"]);
            if (job == null)
                throw new Exception("This job not found");

            var resultCategory = await _categoryRepository.AnyAsync(c => c.Id == jobDto.CategoryId);
            if (!resultCategory)
                throw new Exception("This Category not found");

            IReadOnlyList<Skill> existingSkills = await _skillRepository.GetAllAsync([s => jobDto.SkillIds.Contains(s.Id)]);
            if (existingSkills.Count != jobDto.SkillIds.Count)
                throw new Exception("Skill Ids does not exists");

            bool result = await _employerRepository.AnyAsync(c => c.Id == jobDto.EmployerUserId);
            if (!result)
                throw new Exception("This employer not fuond");

            _repository.Update(_mapper.Map(jobDto, job));
            await _repository.SaveChangesAsync();

        }
        public async Task DeleteAsync(long id)
        {
            Job existed = await _repository.GetByIdAsync(id);
            if (existed is null)
            {
                throw new Exception("This entity not found");
            }

            _repository.Delete(existed);
            await _repository.SaveChangesAsync();
        }
    }

}

