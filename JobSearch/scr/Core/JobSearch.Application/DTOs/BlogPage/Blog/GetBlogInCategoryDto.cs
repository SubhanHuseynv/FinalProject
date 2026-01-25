using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Blog
{
    public record GetBlogInCategoryDto(long Id,string Name,string Image,DateTime CreatedAt);
    
    
}
