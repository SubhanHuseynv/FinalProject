using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Admin
{
    public record PutUserDto(
        string Name,
        string? Surname,
        string Username,
        ICollection<string> Roles
        );
    
    
}
