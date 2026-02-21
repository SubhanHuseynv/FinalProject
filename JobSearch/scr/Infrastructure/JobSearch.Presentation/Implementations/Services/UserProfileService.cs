using AutoMapper;
using JobSearch.Application.DTOs.UserProfile;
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

        public UserProfileService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            IWebHostEnvironment env)
        {
            _userManager = userManager;
            _mapper = mapper;
            _env = env;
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
    }
}
