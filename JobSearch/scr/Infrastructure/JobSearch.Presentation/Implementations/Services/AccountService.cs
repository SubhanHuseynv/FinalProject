using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;


//Burada ise yalniz login ve register emeliyyatlari icra olunur
namespace JobSearch.Persistence.Implementations.Services
{
    internal class AccountService : IAccountService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly IConfiguration _configuration;
        private readonly ITokenService _tokenService;
        private readonly IWebHostEnvironment _env;

        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository,
            IConfiguration configuration,
            ITokenService tokenService,
            IWebHostEnvironment env
            )
        {
            _userManager = userManager;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _configuration = configuration;
            _tokenService = tokenService;
            _env = env;
        }
        public async Task RegisterAsync(RegisterDto userDto)
        {
            if (userDto.GetEmployer is null && userDto.GetCandidate is null)
            {
                throw new Exception("Your rol not found");
            }

            if (userDto.GetEmployer is not null && userDto.GetCandidate is not null)
            {
                throw new Exception("You must choose one of them");
            }

            if (userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                {
                    throw new Exception("This file type is not true");
                }
                if (!userDto.Profile.FileValidateSize(3, Utilities.Enums.FileSize.MB))
                {
                    throw new Exception("This file size is not true");
                }
            }
            if (userDto.GetEmployer is not null)
            {
                if (!await _cityRepository.AnyAsync(c => c.Id == userDto.GetEmployer.CityId))
                    throw new Exception("This city not found");
            }


            AppUser user = _mapper.Map<AppUser>(userDto);
            if(userDto.Profile is not null)
            {
                user.Profile =await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images","profile");
            }
            else
            {
                    
                user.Profile= "avatar2.png";
            }

            if (userDto.Surname is not null)
                user.Surname = userDto.Surname.Capitalize();


            IdentityResult result = await _userManager.CreateAsync(user, userDto.Password);
            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach (var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }

            if (userDto.isEmployer == true)
            {
                await _userManager.AddToRoleAsync(user, Roles.Employer.ToString());
            }
            else
            {
                await _userManager.AddToRoleAsync(user,Roles.Candidate.ToString());
            }
        }
        public async Task<TokenResponsesDto> LoginAsync(LoginDto userDto)
        {
            AppUser? user = await _userManager.Users.FirstOrDefaultAsync(u => u.UserName == userDto.UsernameOrEmail || u.Email == userDto.UsernameOrEmail);

            //.Include(nameof(AppUser.Candidate)).Include(nameof(AppUser.Employer.City.Country))

            if (user is null)
            {
                throw new Exception("Username, Email Or Password is invalid");
            }
            bool result = await _userManager.CheckPasswordAsync(user, userDto.Password);
            if (!result)
            {
               await _userManager.AccessFailedAsync(user);
                throw new Exception("Username, Email Or Password is invalid");
            }
                if (DateTimeOffset.UtcNow <= user.LockoutEnd)
                {
                    throw new Exception("Your account has been blocked");
                }

            user.LockoutEnd = null;
            await _userManager.UpdateAsync(user);
            var roles=await _userManager.GetRolesAsync(user);
            return _tokenService.CreateAccesToken(user,roles,15);
            
        }
    }
}
