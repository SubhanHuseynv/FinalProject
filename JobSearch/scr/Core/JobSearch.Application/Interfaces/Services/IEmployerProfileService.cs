using JobSearch.Application.DTOs.EmployerProfile;
using JobSearch.Application.DTOs.AppUser;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEmployerProfileService
    {
        Task<GetEmployerProfileDto> GetProfileAsync(long id);
        Task UpdateProfileAsync(long id, PutEmployerProfileDto userDto);
        Task UploadImageAsync(long id, UploadImageDto imageDto);
        Task DeleteImageAsync(long id, string ImageName);
    }
}
