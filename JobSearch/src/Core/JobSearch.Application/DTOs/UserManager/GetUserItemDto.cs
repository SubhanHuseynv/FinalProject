using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.UserManager
{
    public record GetUserItemDto
    (
          string Id,
          string Name,
         string? Surname,
         string SecureUrl,
         string Email,
         string Username,
         bool IsBlocked
    );
}
