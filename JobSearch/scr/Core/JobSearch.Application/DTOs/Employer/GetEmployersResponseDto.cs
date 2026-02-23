using System.Collections.Generic;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployersResponseDto(
        IReadOnlyList<GetEmployerItemDto> Items,
        int TotalCount);
}
