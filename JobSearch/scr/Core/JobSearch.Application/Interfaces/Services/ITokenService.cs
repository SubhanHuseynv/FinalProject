using JobSearch.Application.DTOs.Token;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ITokenService
    {
        TokenResponsesDto CreateAccessToken(AppUser user, IEnumerable<string> roles, int accessTokenMinutes, int refreshTokenDays);
    }
}
