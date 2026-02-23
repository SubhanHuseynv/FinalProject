using AutoMapper;
using JobSearch.Application.DTOs.UserProfile;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class UserProfileService:IUserProfileService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly IWebHostEnvironment _env;
        private readonly ICandidateRepository _candidateRepository;
        private readonly IEmployerRepository _employerRepository;

        public UserProfileService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            IWebHostEnvironment env,
            ICandidateRepository candidateRepository,
            IEmployerRepository employerRepository)
        {
            _userManager = userManager;
            _mapper = mapper;
            _env = env;
            _candidateRepository = candidateRepository;
            _employerRepository = employerRepository;
        }

        public async Task<GetUserProfileDto> GetUserProfileDto(string id)
        {
            AppUser? user = await _userManager.Users.FirstOrDefaultAsync(u => u.Id == id);
            if (user == null)
                throw new Exception("User not found");

            return _mapper.Map<GetUserProfileDto>(user);
        }

        public async Task PutUserAsync(string id,PutUserProfileDto userDto)
        {
            if (userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                {
                    throw new Exception("File type is invalid");
                }
                if (!userDto.Profile.FileValidateSize(3, FileSize.MB))
                {
                    throw new Exception("File size is invalid");
                }
            }

            AppUser user = await _userManager.Users.FirstOrDefaultAsync(u => u.Id == id);
            if (user is null)
                throw new Exception("User not found");

            if (!string.IsNullOrWhiteSpace(userDto.Username))
            {
                if (string.IsNullOrWhiteSpace(userDto.OldPassword))
                    throw new Exception("Password is required to change username");
                if (!await _userManager.CheckPasswordAsync(user, userDto.OldPassword))
                    throw new Exception("Invalid password");

                IdentityResult result = await _userManager.SetUserNameAsync(user, userDto.Username);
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

            if (userDto.Password is not null && userDto.OldPassword is not null)
            {
                IdentityResult result1 = await _userManager.ChangePasswordAsync(user, userDto.OldPassword, userDto.Password);
                if (!result1.Succeeded)
                {
                    StringBuilder sb = new StringBuilder();
                    foreach (var error in result1.Errors)
                    {
                        sb.Append(error.Description);
                    }
                    throw new Exception(sb.ToString());
                }
            }

            if (userDto.Profile is not null)
            {
                if (user.Profile != "avatar2.png" && !string.IsNullOrEmpty(user.Profile))
                {
                    user.Profile.DeleteFile(_env.WebRootPath, "assets", "images", "profile");
                }
                user.Profile = await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
            }

            await _userManager.UpdateAsync(user);
        }

        public async Task DeleteUserAsync(DeleteUserProfileDto profileDto)
        {
            AppUser? user = await _userManager.Users
                .Include(u=>u.Candidate)
                .Include(u=>u.Employer)
                .FirstOrDefaultAsync(u=>u.UserName == profileDto.UsernameOrEmail || u.Email== profileDto.UsernameOrEmail);
            if (user == null) throw new Exception("User not found");

            if (!await _userManager.CheckPasswordAsync(user, profileDto.Password)) 
                throw new Exception("Password is incorrect");

            if(user.Employer is not null)
            {
                 _employerRepository.Delete(user.Employer);
                await _employerRepository.SaveChangesAsync();
            }
            if(user.Candidate is not null)
            {
                _candidateRepository.Delete(user.Candidate);
                await _candidateRepository.SaveChangesAsync();
            }
            await _userManager.DeleteAsync(user);


        }
    }
}
