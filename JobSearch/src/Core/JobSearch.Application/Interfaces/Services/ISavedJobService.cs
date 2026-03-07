using JobSearch.Application.DTOs.SavedJob;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ISavedJobService
    {
        Task AddAsync(long candidateId, long jobId);
        Task RemoveAsync(long candidateId, long jobId);
        Task<IReadOnlyList<GetSavedJobDto>> GetAllAsync(long candidateId);
    }
}
