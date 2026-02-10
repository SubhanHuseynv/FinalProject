using System.Collections.Generic;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record GetBlogsResponseDto(
        IReadOnlyList<GetBlogItemDto> Items,
        int TotalCount
    );
}
