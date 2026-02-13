using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Implementations.Repositories;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateService:ICandidateService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;

        public CandidateService(
            UserManager<AppUser> userManager,
            IMapper mapper)
        {
           _userManager = userManager;
            _mapper = mapper;
        }
        public async Task<IReadOnlyList<GetCandidateItemDto>> GetAllAsync()
        {
            IQueryable<AppUser> users = _userManager.Users.Include("Candidate.City.Country").Include("Candidate.CandidateSkills.Skill");
            users = users.Where(u => u.Candidate != null);

            return _mapper.Map<IReadOnlyList<GetCandidateItemDto>>(users);
        }
        public async Task<GetCandidateDto> GetByIdAsync(string id)
        {
            AppUser? user = await _userManager.Users
                .Include("Candidate.Resume.Experiences").Include("Candidate.Resume.Educations")
                .Include("Candidate.CandidateSkills.Skill").Include("Candidate.Resume.Educations.School")
                .FirstOrDefaultAsync(u=>u.Id == id);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetCandidateDto>(user);
        }
    }
}
