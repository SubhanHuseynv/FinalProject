using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Infrastructure.Implementations.Services
{
    internal class TokenService:ITokenService
    {
        private readonly IConfiguration _configuration;

        public TokenService(IConfiguration configuration)
        {
            _configuration = configuration;
        }


        public TokenResponsesDto  CreateAccesToken(AppUser user,IEnumerable<string> roles,int minutes)
        {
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

            foreach (string role in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role,role));
            }



            JwtSecurityToken securityToken = new JwtSecurityToken(
                issuer: _configuration["JWT:issuer"],
                audience: _configuration["JWT:audience"],
                expires: DateTime.UtcNow.AddMinutes(minutes),
                notBefore: DateTime.UtcNow,
                claims: claims,
                signingCredentials: new SigningCredentials(
                    new SymmetricSecurityKey(
                        Encoding.ASCII.GetBytes(_configuration["JWT:secretKey"])),
                    SecurityAlgorithms.HmacSha256)

                );


          
            return new TokenResponsesDto(
                new JwtSecurityTokenHandler().WriteToken(securityToken), user.UserName,
                securityToken.ValidTo);
        }


    }
}
