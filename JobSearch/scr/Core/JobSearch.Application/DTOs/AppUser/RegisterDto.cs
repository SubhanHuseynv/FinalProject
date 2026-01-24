using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.AppUser
{
    public record RegisterDto(
        string Name,
        string Surname,
        string UserName,
        string Email,
        string Password,
        string ConfirmPassword);
    
    
}
