using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.BlogPage.Category
{
    public record GetCategoryItemDto(long Id,string Name,int BlogCount);
    
    
}
