using AutoMapper;
using JobSearch.Application.DTOs.Profil;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;

using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;

using System.Text;




//Burda ise user in oz profilin gormeye imkan verir ve elave olaraq profilrepositoryile isleyir
namespace JobSearch.Persistence.Implementations.Services
{
    internal class ProfileService : IProfileService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IWebHostEnvironment _env;
        private readonly ICityRepository _cityRepository;
        private readonly IMapper _mapper;
        private readonly ISkillRepository _skillRepository;

        public ProfileService(
            UserManager<AppUser> userManager,
            IWebHostEnvironment env,
            ITokenService tokenService,
            ICityRepository cityRepository,
            IMapper mapper,
            ISkillRepository skillRepository
            )
        {
            _userManager = userManager;
            _env = env;
            _cityRepository = cityRepository;
            _mapper = mapper;
            _skillRepository = skillRepository;
        }
        public async Task<GetProfileDto> GetProfilAsync(string id)
        {
            AppUser? user = await _userManager.Users.FirstOrDefaultAsync(u => u.Id == id);
            if (user is null)
                throw new Exception("This user not found");

            if (await _userManager.IsInRoleAsync(user, nameof(Roles.Candidate)))
            {
                AppUser? appUser = await _userManager.Users
                    .Include("Candidate.CandidateSkills.Skill").Include("Candidate.City.Country")
                    .Include("Candidate.Resume.Educations").Include("Candidate.Resume.Experiences").Include("Candidate.Resume.CVs")
                    .FirstOrDefaultAsync(u => u.Id == id);

                return _mapper.Map<GetProfileDto>(appUser);
            }
            if(await _userManager.IsInRoleAsync(user, nameof(Roles.Employer)))
            {
                AppUser? appUser=await _userManager.Users
                    .Include("Employer.City.Country")
                    .FirstOrDefaultAsync(c=>c.Id == id);

                return _mapper.Map<GetProfileDto>(appUser);
            }

            return _mapper.Map<GetProfileDto>(user);
        }


        public async Task UpdateProfileAsync(string id, PutProfdfdileDto profileDto)
        {
            if (profileDto.Profile is not null)
            {
                if (!profileDto.Profile.FileValidateType("image/"))
                {
                    throw new Exception("This file type is invalid");
                }
                if (!profileDto.Profile.FileValidateSize(3, Utilities.Enums.FileSize.MB))
                {
                    throw new Exception("This file size is invalid");
                }
            }
            //user manager de include oluna bilmediyine gore ayrica repo acdim ona uygun
            AppUser? user = await _userManager.Users
               .Include("Candidate.CandidateSkills.Skill").Include("Candidate.City").Include("Employer.City")
               .FirstOrDefaultAsync(u => u.Id == id);
            //AppUser user = await _profileRepository.GetByIdAsync(id, includes: ["Candidate.CandidateSkills","Candidate.City", "Employer.City"]);
            if (user is null)
            {
                throw new Exception("This user not found");
            }



            //burda her request olaraq her ikisin de gondere biler ama candidate ise bele deyilll
            if (user.Candidate is not null)
            {
                if (profileDto.GetEmployer is not null)
                {
                    throw new Exception("Role is invalid");
                }
                if (profileDto.GetCandidate.CityId is not null && profileDto.GetCandidate.CityId > 0)
                {
                    if (!await _cityRepository.AnyAsync(c => c.Id == profileDto.GetCandidate.CityId))
                        throw new Exception("City not found");
                }
                if (profileDto.GetCandidate.Gender is not null)
                {
                    if (!Enum.IsDefined(typeof(Gender), profileDto.GetCandidate.Gender))
                        throw new Exception("This Gender type does not exists");
                }
                if (profileDto.GetCandidate.SkillIds is not null)
                {
                    var skills = await _skillRepository.GetAllAsync(filters: [s => profileDto.GetCandidate.SkillIds.Contains(s.Id)]);
                    if (skills.Count != profileDto.GetCandidate.SkillIds.Count)
                        throw new Exception("Skills not found");
                }
            }

            if (user.Employer is not null)
            {
                if (profileDto.GetCandidate is not null)
                {
                    throw new Exception("Role is invalid");
                }
                bool resultCity = await _cityRepository.AnyAsync(c => c.Id == profileDto.GetEmployer.CityId);
                if (!resultCity)
                    throw new Exception("City not found");
            }

            if (profileDto.Username is not null && profileDto.Username != user.UserName)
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

            if (profileDto.Email is not null && profileDto.Email != user.Email)
            {
                string token = await _userManager.GenerateChangeEmailTokenAsync(user, profileDto.Email);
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

            if (profileDto.Password is not null && !profileDto.Password.IsNullOrEmpty())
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

            if (profileDto.Profile is not null)
            {
                if (user.Profile != "avatar2.png")
                {
                    user.Profile.DeleteFile(_env.WebRootPath, "assets", "images", "profile");
                }
                await profileDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
            }

            await _userManager.UpdateAsync(_mapper.Map(profileDto, user));
        }
        public async Task DeleteProfileAsync(string id)
        {
            AppUser? user = await _userManager.Users
                .Include(nameof(AppUser.Candidate)).Include(nameof(AppUser.Employer))
                .FirstOrDefaultAsync(x => x.Id == id);
            if (user is null)
            {
                throw new Exception("This user not found");
            }

            if (user.Profile != "avatar2.png")
            {
                FileValidator.DeleteFile(_env.WebRootPath, "assets", "images", "profile", user.Profile);
            }


            await _userManager.DeleteAsync(user);
        }
    }
}
