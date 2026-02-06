using AutoMapper;
using JobSearch.Application.DTOs.Profil;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class ProfileService:IProfileService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly IProfileRepository _profileRepository;

        public ProfileService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            IProfileRepository profileRepository
            )
        {
           _userManager = userManager;
            _mapper = mapper;
          _profileRepository = profileRepository;
        }
        public async Task<GetProfilDto> GetProfilAsync(string id)
        {

            AppUser? user =await _profileRepository.GetByIdAsync(id,[nameof(AppUser.Candidate),
                nameof(AppUser.Employer),"Employer.City","Employer.City.Country"]);
            if(user is null)
            {
                throw new Exception("This user not found");
            }
  
            GetProfilDto profilDto = new(
                Name:user.Name,
                Profil:user.Profile,
                Username:user.UserName,
                Email:user.Email,
                Bio:user.Bio,
                Links:user.Links,
                Surname:user.Candidate is not null ? user.Surname : null,

                getCandidate:user.Candidate is not null 
                   ? 
                new GetCandidateInProfileDto(
                    user.Candidate.Headline,
                    user.Candidate.IsShown) 
                : null,

                getEmployer:user.Employer is not null
                   ?
                new GetEmployerInProfilDto(
                    user.Employer.About,
                    user.Employer.CompanySize,
                    user.Employer.Address,
                    user.Employer.MapAddress,
                    user.Employer.City.Name,
                    user.Employer.City.Country.Name
                    )
                : null
                );

            
            return profilDto;
        }
    }
}
