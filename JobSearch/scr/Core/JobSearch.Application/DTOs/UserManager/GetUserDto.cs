using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.UserManager
{
    public record GetUserDto(
        string SecureUrl,
        string Name,
        string? Surname,
        string Email,
        string Username,
        bool IsBlocked,
        ICollection<string> Roles

        );
    
    
}
