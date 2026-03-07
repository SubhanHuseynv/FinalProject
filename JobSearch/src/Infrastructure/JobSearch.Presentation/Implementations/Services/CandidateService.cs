using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Application.Utilities.Enums;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateService : ICandidateService
    {
        private readonly ICandidateRepository _repository;
        private readonly IMapper _mapper;

        public CandidateService(ICandidateRepository repository, IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<GetCandidatesResponseDto> GetAllAsync(CandidateQuery query)
        {
            var filters = new List<Expression<Func<CandidateUser, bool>>>();
            if(query.Keyword is not null)
            {
                filters.Add(c => c.AppUser.Name.Contains(query.Keyword) ||
                c.AppUser.Surname.Contains(query.Keyword) || c.Headline.Contains(query.Keyword));
            }

            if(query.CityId > 0)
            {
                filters.Add(c=>c.CityId==query.CityId);
            }

            if(query.CountryId > 0)
            {
                filters.Add(c=>c.City.CountryId==query.CountryId);
            }

            if(query.SkillIds is not null)
            {
                filters.Add(c => c.CandidateSkills.Any(cs => query.SkillIds.Contains(cs.SkillId)));
            }

            if(query.EmloyerId > 0)
            {
                filters.Add(c => c.EmployerCandidate.Any(ec => ec.EmployerId == query.EmloyerId));
            }

            Expression<Func<CandidateUser, object>> sort = c => c.CreatedAt;
            bool isDesc = true;
            switch (query.sort)
            {
                case CandidateSort.HighSalary:
                    sort = c => c.MaxExpectedSalary;
                    isDesc = true;
                    break;
                case CandidateSort.LowSalary:
                    sort = c => c.MinExpectedSalary;
                    isDesc = false;
                    break;
            }

            filters.Add(c => c.MinExpectedSalary >= query.MinExpectedSalary);
            filters.Add(c => c.MaxExpectedSalary <= query.MaxExpectedSalary);

            filters.Add(c => c.IsShown == true);

            IReadOnlyList<CandidateUser> candidateUsers =
                await _repository.GetAllAsync(
                page: query.page,
                take: query.take,
                sort:sort,
                isDesc:isDesc,
                filters:filters,
                includes: [ nameof(CandidateUser.AppUser), "City.Country", "CandidateSkills.Skill"]
            );
            int totalCount = await _repository.GetCountAsync(filters);
            return new GetCandidatesResponseDto(
                _mapper.Map<IReadOnlyList<GetCandidateItemDto>>(candidateUsers),
                totalCount);
        }

        public async Task<GetCandidateDto> GetByIdAsync(long id)
        {
            CandidateUser candidate = await _repository.GetByIdAsync(id,
                includes: [nameof(CandidateUser.AppUser),
                    "City.Country","CandidateSkills.Skill","Resume.CVs","Resume.Experiences","Resume.Educations.School"]);

            if (candidate is null || candidate.IsShown==false)
                throw new Exception("Candidate not found");

            return _mapper.Map<GetCandidateDto>(candidate);
        }
      
    }
}
