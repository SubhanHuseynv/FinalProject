using JobSearch.Application.DTOs.Education;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEducationService
    {
      Task<IReadOnlyList<GetEducationItemDto>> GetAllAsync();
        Task<GetEducationDto> GetByIdAsync(long id);
        Task CreateAsync(PostEducationDto educationDto);
        Task UpdateAsync(long id, PutEducationDto educationDto);
        Task DeleteAsync(long id);


        }
}
