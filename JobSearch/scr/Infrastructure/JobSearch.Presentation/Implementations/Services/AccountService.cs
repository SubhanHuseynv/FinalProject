using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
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

namespace JobSearch.Persistence.Implementations.Services
{
    internal class AccountService : IAccountService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly IConfiguration _configuration;

        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository,
            IConfiguration configuration)
        {
            _userManager = userManager;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _configuration = configuration;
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

            if (userDto.GetEmployer is not null)
            {
                if (!await _cityRepository.AnyAsync(c => c.Id == userDto.GetEmployer.CityId))
                    throw new Exception("This city not found");
            }



            IdentityResult result = await _userManager.CreateAsync(_mapper.Map<AppUser>(userDto), userDto.Password);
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
        public async Task<string> LoginAsync(LoginDto userDto)
        {
            AppUser user = await _userManager.Users.FirstOrDefaultAsync(u => u.UserName == userDto.UsernameOrEmail || u.Email == userDto.UsernameOrEmail);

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

            ICollection<Claim> claims = new List<Claim>
                {
                    new Claim(ClaimTypes.NameIdentifier,user.Id),
                    new Claim(ClaimTypes.Email,user.Email),
                    new Claim(ClaimTypes.Name,user.UserName)
                };

            if (user.Employer is not null)
            {
                claims.Add(new Claim(ClaimTypes.GivenName, user.Employer.Name));
            }
            if (user.Candidate is not null)
            {
                claims.Add(
                    new Claim(ClaimTypes.GivenName, user.Candidate.Name)
                    );
                claims.Add(
                new Claim(ClaimTypes.Surname, user.Candidate.Surname)
                );
            }

            SymmetricSecurityKey securityKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(_configuration["JWT:secretKey"]));

            SigningCredentials credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);




            JwtSecurityToken securityToken = new JwtSecurityToken(
                issuer: _configuration["JWT:issuer"],
                audience: _configuration["JWT:audience"],
                expires: DateTime.UtcNow.AddMinutes(15),
                notBefore: DateTime.UtcNow,
                claims:claims,
                signingCredentials:credentials
                );


            JwtSecurityTokenHandler handler = new JwtSecurityTokenHandler();
           return handler.WriteToken( securityToken );
        }
    }
}
