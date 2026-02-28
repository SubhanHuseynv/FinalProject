using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.DTOs.BlogPage.Tag;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record GetBlogDto(
        long Id,
        string Name,
        string CreatedBy,
        DateTime CreatedAt,
        string? MainImage,
        string? Link,
        ICollection<string> Images,
        string MainContent,
        ICollection<GetTagInBlog> GetTags,
        GetCategoryInBlogDto? GetCategory
        );
    
}
