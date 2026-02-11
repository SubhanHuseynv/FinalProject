using JobSearch.Application.DTOs.Skill;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record GetCandidateInProfileDto(
         string Headline,
         string Surname,
         bool IsShown,
         int? minExpectedSalary,
         int? maxExpectedSalery,
         int? Age,
         string? Gender,
         string? CityName,
         string? CountryName,
         IEnumerable<GetSkillInCandidateDto> getSkills
        );
     
    
}
//public int? minExpectedSalary { get; set; }
//public int? maxExpectedSalary { get; set; }
//public int? Age { get; set; }
//public Gender? Gender { get; set; }