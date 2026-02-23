using System.Collections.Generic;

namespace JobSearch.Application.DTOs.Candidate
{
    public record GetCandidatesResponseDto(
        IReadOnlyList<GetCandidateItemDto> Items,
        int TotalCount);
}
