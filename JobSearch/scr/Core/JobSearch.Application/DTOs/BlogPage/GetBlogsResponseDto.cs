using JobSearch.Application.DTOs.BlogPage.Blog;
using System.Collections.Generic;

namespace JobSearch.Application.DTOs.BlogPage
{
    public record GetBlogsResponseDto(
        IReadOnlyList<GetBlogItemDto> Items,
        int TotalCount
    );
}