using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Domain.Entities.BlogPage;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record PostBlogDto(
        string Name,
        string Content,
        string MainContent,
        GetCategoryInBlogDto Category,
        string CreatedBy,
        DateTime CreatedAt,
        IFormFile MainPhoto,
        List<IFormFile>? Additional,
        ICollection<GetSharesInBlog> Shares
        );
}

