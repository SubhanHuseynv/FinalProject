using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Data;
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
        private readonly ITokenService _tokenService;
        private readonly IWebHostEnvironment _env;

        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository,
            ITokenService tokenService,
            IWebHostEnvironment env
            )
        {
            _userManager = userManager;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _tokenService = tokenService;
            _env = env;
        }

        public async Task CandidateRegisterAsync(CandidateRegisterDto userDto)
        {
            if (userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                    throw new Exception("File type is invalid");

                if (!userDto.Profile.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            AppUser user = _mapper.Map<AppUser>(userDto);
           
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

            if (userDto.Profile is not null)
            {
                user.Profile = await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
                await _userManager.UpdateAsync(user);
            }

            await _userManager.AddToRoleAsync(user, nameof(Roles.Candidate));
        }

        public async Task EmployerRegisterAsync(EmployerRegisterDto userDto)
        {
            if(userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                    throw new Exception("File type is invalid");

                if (!userDto.Profile.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            if (!await _cityRepository.AnyAsync(c => c.Id == userDto.CityId))
                throw new Exception("City not found");

            AppUser user =_mapper.Map<AppUser>(userDto);

            IdentityResult result = await _userManager.CreateAsync(user, userDto.Password);
            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach (var error in result.Errors)
                {
                    sb.Append(error);
                }
                throw new Exception(sb.ToString());
            }

            if(userDto.Profile is not null)
            {
                user.Profile = await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");

                await _userManager.UpdateAsync(user);
            }

            await _userManager.AddToRoleAsync(user, nameof(Roles.Employer));
        }

        public async Task<TokenResponsesDto> LoginAsync(LoginDto userDto)
        {
            AppUser? user = await _userManager.FindByNameAsync(userDto.UsernameOrEmail)
                ?? await _userManager.FindByEmailAsync(userDto.UsernameOrEmail);
            if (user is null)
                throw new Exception("Username, Email Or Password is invalid");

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

            var roles = await _userManager.GetRolesAsync(user);

            user.LockoutEnd = null;
            TokenResponsesDto tokenResponses = await _createTokenResponse(user, roles);

            return tokenResponses;
        }

       


        public async Task<TokenResponsesDto> LoginByRefresh(string refresh)
        {
            AppUser user = await _userManager.Users.FirstOrDefaultAsync(u => u.RefreshToken == refresh);
            if (user is null)
                throw new Exception("Not found");

            if (user.RefreshTokenExpiredAt < DateTimeOffset.UtcNow)
                throw new Exception("Expired Token Exception");

            TokenResponsesDto tokenResponses =await _createTokenResponse(user,await _userManager.GetRolesAsync(user));

            return tokenResponses;
        }

        private async Task<TokenResponsesDto> _createTokenResponse(AppUser user, IList<string> roles)
        {
            TokenResponsesDto tokenResponses = _tokenService.CreateAccessToken(
                            user, await _createClaims(user, roles), 3);
            user.RefreshToken = tokenResponses.RefreshToken;
            user.RefreshTokenExpiredAt = tokenResponses.RefreshExpireTime;
            await _userManager.UpdateAsync(user);
            return tokenResponses;
        }

        private async Task<ICollection<Claim>> _createClaims(AppUser user, IEnumerable<string> roles)
        {
            ICollection<Claim> claims = new List<Claim>
                {
                    new Claim(ClaimTypes.NameIdentifier,user.Id),
                    new Claim(ClaimTypes.Email,user.Email),
                    new Claim(ClaimTypes.Name,user.UserName),
                    new Claim(ClaimTypes.GivenName,user.Name)
                };
            if (user.Surname is not null)
            {
                claims.Add(new Claim(ClaimTypes.Surname, user.Surname));
            }


            foreach (string role in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role, role));
            }

            return claims;
        }
    }
}
