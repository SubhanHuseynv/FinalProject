using JobSearch.Application.DTOs.SavedCandidate;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ISavedCandidateService
    {
        Task AddAsync(long employerId, long candidateId);
        Task RemoveAsync(long employerId, long candidateId);
        Task<IReadOnlyList<GetSavedCandidateDto>> GetAllAsync(long employerId);
    }
}
