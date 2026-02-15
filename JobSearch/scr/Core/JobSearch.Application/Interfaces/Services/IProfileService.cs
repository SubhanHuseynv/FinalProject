using JobSearch.Application.DTOs.Profil;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IProfileService
    {
        Task<GetProfileDto> GetProfilAsync(string id);
        Task UpdateProfileAsync(string id, PutProfdfdileDto profileDto);
        Task DeleteProfileAsync(string id);
    }
}
