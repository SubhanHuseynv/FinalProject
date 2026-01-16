using JobSearch.Application.DTOs.Job;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Category
{
    public record GetCategoryDto(long Id,
        string Name,
        ICollection<GetJobInCategoryDto> GetProducts,
        ICollection<GetSkillInCategoryDto> GetSkills
        );
   
}
