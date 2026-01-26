using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.DTOs.BlogPage.Tag;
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
        string MainContent,
        long Category,
        ICollection<long>GetTags,   
        string CreatedBy,
        DateTime CreatedAt,
        IFormFile MainPhoto,
        List<IFormFile>? Additional
        );
}
//yoxlanmali olanlari ilk once name yox, photos shares in photos u yoxlana biler,
