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
    internal class TokenService : ITokenService
    {
        private readonly IConfiguration _configuration;

        public TokenService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public TokenResponsesDto CreateAccessToken(AppUser user, IEnumerable<Claim> claims, int minutes)
        {
          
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
                securityToken.ValidTo,CreateRefreshToken(),securityToken.ValidTo.AddMinutes(minutes/1));
        }

        public string CreateRefreshToken()
        {
            return Guid.NewGuid().ToString();
        }
    }
}
