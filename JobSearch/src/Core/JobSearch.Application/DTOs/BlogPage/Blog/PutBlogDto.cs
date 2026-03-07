using JobSearch.Application.DTOs.BlogPage.Category;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record PutBlogDto(
        string Name,
        string MainContent,
        long CategoryId,
        string? Link,
        ICollection<long> TagIds,
        IFormFile? MainPhoto,
        List<IFormFile>? Additional,
        ICollection<string>? RemoveImageNames,
        long EmployerUserId
        );
    
    
}
