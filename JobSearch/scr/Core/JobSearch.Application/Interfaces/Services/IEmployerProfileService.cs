using JobSearch.Application.DTOs.EmployerProfile;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEmployerProfileService
    {
        Task<GetEmployerProfileDto> GetProfileAsync(long id);
        Task UpdateProfileAsync(long id, PutEmployerProfileDto userDto);
    }
}
