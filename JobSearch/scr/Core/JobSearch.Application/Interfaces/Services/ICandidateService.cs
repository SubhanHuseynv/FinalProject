using JobSearch.Application.DTOs.Candidate;



namespace JobSearch.Application.Interfaces.Services
{
    public interface ICandidateService
    {
        Task<IReadOnlyList<GetCandidateItemDto>> GetAllAsync();
        Task<GetCandidateDto> GetByIdAsync(string id);
    }
}
