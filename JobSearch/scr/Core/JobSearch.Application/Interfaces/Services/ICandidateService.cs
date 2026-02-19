using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.Queries;
using JobSearch.Application.Utilities.Enums;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICandidateService
    {
        Task<IReadOnlyList<GetCandidateItemDto>> GetAllAsync(CandidateQuery query);
        Task<GetCandidateDto> GetByIdAsync(long id);
    }
}
