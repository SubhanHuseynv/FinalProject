using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Category
{
    public record GetCategoryItemDto(long Id,
        string Name,
        int JobCount,
        string SecureUrl
        );
    
}
