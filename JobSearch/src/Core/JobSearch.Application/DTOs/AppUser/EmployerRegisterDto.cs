using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.AppUser
{
    public record EmployerRegisterDto
    (
        string Name,
        string Username,
        string Email,
        string Password,
        string ConfirmPassword,
        string Bio,
        long CityId,
        int EmployeeSize,

        IFormFile? Profile
     );
}
