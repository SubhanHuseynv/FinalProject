using AutoMapper;
using JobSearch.Application.DTOs.Profil;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repositories;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;



//Burda ise user in oz profilin gormeye imkan verir ve elave olaraq profilrepositoryile isleyir
namespace JobSearch.Persistence.Implementations.Services
{
    internal class ProfileService : IProfileService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IProfileRepository _profileRepository;
        private readonly IWebHostEnvironment _env;
        private readonly ICityRepository _cityRepository;

        public ProfileService(
            UserManager<AppUser> userManager,
            IProfileRepository profileRepository,
            IWebHostEnvironment env,
            ITokenService tokenService,
            ICityRepository cityRepository
            )
        {
            _userManager = userManager;
            _profileRepository = profileRepository;
            _env = env;
            _cityRepository = cityRepository;
        }
        public async Task<GetProfileDto> GetProfilAsync(string id)
        {

            AppUser? user = await _profileRepository.GetByIdAsync(id,includes:["Candidate.CandidateSkills",
                nameof(AppUser.Employer),"Employer.City","Employer.City.Country"]);
            if (user is null)
            {
                throw new Exception("This user not found");
            }
            

            var roles = await _userManager.GetRolesAsync(user);
            bool res=await _userManager.IsInRoleAsync(user,nameof(AppUser.Candidate));
            if (roles.Contains(nameof(Roles.Candidate)))
            {
                return new GetProfileDto(
                Name: user.Name,
                Profil: user.Profile,
                Username: user.UserName,
                Email: user.Email,
                Bio: user.Bio,
                Links: user.Links,
                getCandidate: new GetCandidateInProfileDto(
                    user.Candidate.Headline,
                    user.Surname,
                    user.Candidate.IsShown,
                    user.Candidate.minExpectedSalary,
                    user.Candidate.maxExpectedSalary,
                    user.Candidate.Age,
                    user.Candidate.Gender.ToString(),
                    user.Candidate.City.Name,
                    user.Candidate.City.Country.Name,
                    getSkills:
                    user.Candidate.CandidateSkills.Select(cs => new GetSkillInCandidateDto(
                        id: cs.SkillId, Name: cs.Skill.Name))
                    ),
                getEmployer: null);
                
            }
            if (roles.Contains(nameof(Roles.Employer)))
            {
                return new GetProfileDto(
             Name: user.Name,
             Profil: user.Profile,
             Username: user.UserName,
             Email: user.Email,
             Bio: user.Bio,
             Links: user.Links,
             getEmployer:
                new GetEmployerInProfilDto(
                    user.Employer.About,
                    user.Employer.CompanySize,
                    user.Employer.Address,
                    user.Employer.MapAddress,
                    user.Employer.City.Name,
                    user.Employer.City.Country.Name
                    ),
             getCandidate: null
                 );
            }
            return new GetProfileDto(
             Name: user.Name,
             Profil: user.Profile,
             Username: user.UserName,
             Email: user.Email,
             Bio: user.Bio,
             Links: user.Links,
             getEmployer: null,
             getCandidate: null);

        }


        public async Task UpdateProfileAsync(string id, UpdateProfilDto profileDto)
        {
            if (profileDto.Profil is not null)
            {
                if (!profileDto.Profil.FileValidateType("image/"))
                {
                    throw new Exception("This file type is invalid");
                }
                if (!profileDto.Profil.FileValidateSize(3, Utilities.Enums.FileSize.MB))
                {
                    throw new Exception("This file size is invalid");
                }
            }

            AppUser user = await _profileRepository.GetByIdAsync(id, includes: ["Candidate.City","Employer.City"]);
            if (user is null)
            {
                throw new Exception("This user not found");
            }

            


            var roles = await _userManager.GetRolesAsync(user);

            if (roles.Contains(nameof(Roles.Candidate)))
            {
                if (profileDto.GetEmployer is not null)
                    throw new Exception("Employer field must be empty");
                user.Surname=profileDto.GetCandidate.Surname;
                user.Candidate.Age = profileDto.GetCandidate.Age;
                if (profileDto.GetCandidate.Gender is not null)
                {
                    switch (profileDto.GetCandidate.Gender)
                    {
                        case (int)Gender.Male:
                            user.Candidate.Gender = Gender.Male;
                            break;
                        case (int)Gender.Female:
                            user.Candidate.Gender = Gender.Female;
                            break;

                        default:
                            throw new Exception("This gender type not found");
                    }
                }
                user.Candidate.minExpectedSalary = profileDto.GetCandidate.minExpectedSalary;
                user.Candidate.maxExpectedSalary = profileDto.GetCandidate.maxExpectedSalery;
                user.Candidate.Age= profileDto.GetCandidate.Age;

                if (profileDto.GetCandidate.CityId is not null)
                {
                    bool cityResult = await _cityRepository.AnyAsync(c => c.Id == profileDto.GetCandidate.CityId);
                    if (!cityResult)
                    {
                        throw new Exception("This city not found");
                    }

                }
                user.Candidate.CityId= profileDto.GetCandidate.CityId;
            }
             if (roles.Contains(nameof(Roles.Employer)))
            {
                if (profileDto.GetCandidate is not null)
                    throw new Exception("Candidate field must be empty");
                user.Employer.About = profileDto.GetEmployer.About;
                user.Employer.CompanySize = profileDto.GetEmployer.CompanySize;
                user.Employer.Address = profileDto.GetEmployer.Addres;
                user.Employer.MapAddress = profileDto.GetEmployer.MapAddress;

              
                    bool cityResult = await _cityRepository.AnyAsync(c => c.Id == profileDto.GetEmployer.CityId);
                    if (!cityResult)
                    {
                        throw new Exception("This city not found");
                    }
                    user.Employer.CityId = profileDto.GetEmployer.CityId;
               
            }
           
                user.Name = profileDto.Name;
                user.Bio = profileDto.Bio;
            user.Links = profileDto.Links?.ToList() ?? new List<string>();



            if (profileDto.Profil is not null)
            {
                if (user.Profile != "avatar2.png")
                {
                    FileValidator.DeleteFile(_env.WebRootPath, "assets", "images", "profile", user.Profile);
                }
                user.Profile = await profileDto.Profil.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
            }
            if (profileDto.Email is not null && user.Email != profileDto.Email)
            {
                var token = await _userManager.GenerateChangeEmailTokenAsync(user, profileDto.Email);
                IdentityResult result = await _userManager.ChangeEmailAsync(user, profileDto.Email, token);
                if (!result.Succeeded)
                {
                    StringBuilder sb = new StringBuilder();
                    foreach (var error in result.Errors)
                    {
                        sb.Append(error.Description);
                    }
                    throw new Exception(sb.ToString());
                }
            }

            if (profileDto.Username is not null && user.UserName != profileDto.Username)
            {
                IdentityResult result = await _userManager.SetUserNameAsync(user, profileDto.Username);
                if (!result.Succeeded)
                {
                    StringBuilder sb = new StringBuilder();
                    foreach (var error in result.Errors)
                    {
                        sb.Append(error.Description);
                    }
                    throw new Exception(sb.ToString());
                }
            }

            if (profileDto.Password is not null || !string.IsNullOrEmpty(profileDto.Password))
            {
                IdentityResult result = await _userManager.ChangePasswordAsync(user, profileDto.OldPassword, profileDto.Password);
                if (!result.Succeeded)
                {
                    StringBuilder sb = new StringBuilder();
                    foreach (var error in result.Errors)
                    {
                        sb.Append(error.Description);
                    }
                    throw new Exception(sb.ToString());
                }
            }

            await _userManager.UpdateAsync( user);
        }
        public async Task DeleteProfile(string id)
        {
            AppUser user = await _userManager.Users.FirstOrDefaultAsync(x => x.Id == id);
            if (user is null)
            {
                throw new Exception("This user not found");
            }

            if(user.Profile != "avatar2.png")
            {
                FileValidator.DeleteFile(_env.WebRootPath,"assets","images","profile",user.Profile);
            }


           await _userManager.DeleteAsync(user);
        }
    }
}
