using JobSearch.Application.DTOs.BlogPage.Blog;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Category
{
    public record GetCategoryDto(long Id,string Name,ICollection<GetBlogInCategoryDto> getBlogs);
    
}
