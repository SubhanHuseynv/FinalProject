using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateService : ICandidateService
    {
        private readonly ICandidateRepository _repository;
        private readonly IMapper _mapper;

        public CandidateService(ICandidateRepository repository,
            IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IReadOnlyList<GetCandidateItemDto>> GetAllAsync(int page,int take)
        {
            IReadOnlyList<CandidateUser> candidateUsers =
                await _repository.GetAllAsync(
                page: page,
                take: take,
                filters: [c=>c.IsShown==true],
                includes: [nameof(CandidateUser.City), nameof(CandidateUser.AppUser), "City.Country", "CandidateSkills.Skill"]
            );
            return _mapper.Map<IReadOnlyList<GetCandidateItemDto>>(candidateUsers);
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
