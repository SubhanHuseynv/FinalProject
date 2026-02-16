using JobSearch.Application.DTOs.EmployerProfile;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEmployerProfileService
    {
        Task<GetEmployerProfileDto> GetProfileAsync(long id);
        Task UpdateProfileAsync(long id, PutEmployerProfileDto userDto);
    }
}
