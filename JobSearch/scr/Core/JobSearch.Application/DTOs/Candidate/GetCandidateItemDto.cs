using JobSearch.Application.DTOs.Skill;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Candidate
{
    public record GetCandidateItemDto(
        string Name,
        string Surname,
        string Headline,
        int MinExpectedSalary,
        int MaxExpectedSalary,
        string CityName,
        string CountryName,
       ICollection<GetSkillInCandidateDto> GetSkills
        );
    
    
}
