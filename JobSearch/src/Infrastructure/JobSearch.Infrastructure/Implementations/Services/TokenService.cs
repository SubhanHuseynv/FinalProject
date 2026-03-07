using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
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
    internal class TokenService : ITokenService
    {
        private readonly IConfiguration _configuration;

        public TokenService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public TokenResponsesDto CreateAccessToken(AppUser user, IEnumerable<string> roles, int accessTokenMinutes, int refreshTokenDays)
        {
            ICollection<Claim> claims = new List<Claim>
                {
                   new Claim(ClaimTypes.NameIdentifier, user.Id),
                    new Claim(ClaimTypes.Email,user.Email),
                    new Claim(ClaimTypes.Name,user.UserName),
                    new Claim(ClaimTypes.GivenName,user.Name)
                };

            if (roles.Contains(nameof(Roles.Employer)))
            {
                claims.Add(new Claim("EmployerId", user.Employer.Id.ToString()));
            }
            if (roles.Contains(nameof(Roles.Candidate)))
            {
                claims.Add(new Claim("CandidateId", user.Candidate.Id.ToString()));
                    claims.Add(new Claim(ClaimTypes.Surname,user.Surname));
            }


                foreach (string role in roles)
                {
                    claims.Add(new Claim(ClaimTypes.Role, role));
                }


            JwtSecurityToken securityToken = new JwtSecurityToken(
                issuer: _configuration["JWT:issuer"],
                audience: _configuration["JWT:audience"],
                expires: DateTime.UtcNow.AddMinutes(accessTokenMinutes),
                notBefore: DateTime.UtcNow,
                claims: claims,
                signingCredentials: new SigningCredentials(
                    new SymmetricSecurityKey(
                        Encoding.ASCII.GetBytes(_configuration["JWT:secretKey"])),
                    SecurityAlgorithms.HmacSha256)

                );

          

            return new TokenResponsesDto(
                new JwtSecurityTokenHandler().WriteToken(securityToken), user.UserName,
                securityToken.ValidTo, CreateRefreshToken(), securityToken.ValidTo.AddDays(refreshTokenDays));
        }

        public string CreateRefreshToken()
        {
            return Guid.NewGuid().ToString();
        }
    }
}
