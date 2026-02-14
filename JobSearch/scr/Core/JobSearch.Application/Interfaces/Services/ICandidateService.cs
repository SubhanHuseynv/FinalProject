using JobSearch.Application.DTOs.Candidate;



namespace JobSearch.Application.Interfaces.Services
{
    public interface ICandidateService
    {
        Task<IReadOnlyList<GetCandidateItemDto>> GetAllAsync(int page,int take);
        Task<GetCandidateDto> GetByIdAsync(long id);
    }
}
