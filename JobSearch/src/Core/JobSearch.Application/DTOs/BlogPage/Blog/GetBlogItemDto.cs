using JobSearch.Application.DTOs.BlogPage.Category;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record GetBlogItemDto(long Id,
        string Name,
        string ImageSecureUrl,
        string MainContent,
        string CreatedBy,
        GetCategoryInBlogDto GetCategory,
        DateTime CreatedAt);
      
    
}
