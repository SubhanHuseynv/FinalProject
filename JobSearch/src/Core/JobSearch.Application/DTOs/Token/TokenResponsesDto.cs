using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Token
{
    public record TokenResponsesDto(string Token, string Username,DateTime Expires, string RefreshToken, DateTime RefreshExpireTime);
}
