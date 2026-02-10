using System.Collections.Generic;

namespace JobSearch.Application.DTOs.Job
{
    public record GetJobsResponseDto
        (
         IReadOnlyList<GetJobItemDto> Items,
         int TotalCount
        );



}
