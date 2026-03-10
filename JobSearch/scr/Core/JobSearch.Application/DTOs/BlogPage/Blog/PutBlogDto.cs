using JobSearch.Application.DTOs.BlogPage.Category;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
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
        IFormFile? Video,
        IFormFile? MainPhoto,
        List<IFormFile>? Additional,
        string? RemoveVideoName,
        ICollection<string>? RemoveImageNames,
        long EmployerUserId
        );
    
    
}
