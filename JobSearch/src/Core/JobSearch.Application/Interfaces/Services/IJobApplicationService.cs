using JobSearch.Application.DTOs.JobApplication;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IJobApplicationService
    {
        Task ApplyAsync(long candidateId, long jobId);
        Task RemoveAsync(long candidateId, long jobId);
        Task RemoveByEmployerAsync(long employerId, long candidateId, long jobId);
        Task<IReadOnlyList<GetEmployerAppliedCandidateDto>> GetAllByEmployerAsync(long employerId, long? jobId);
    }
}
