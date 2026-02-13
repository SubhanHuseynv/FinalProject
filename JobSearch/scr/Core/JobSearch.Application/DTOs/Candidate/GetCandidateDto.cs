using JobSearch.Application.DTOs.Resume;
using JobSearch.Application.DTOs.Skill;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Candidate
{
    public record GetCandidateDto
    (
        string Name,
        string Surname,
        string Headline,
        string Overview,
        string CityName,
        string CountryName,
        string Profile,
        int Age,
        string Email,
        string Gender,
        int MinExpectedSalary,
        int MaxExpectedSalary,
        List<string> Links,
        ICollection<GetSkillInCandidateDto> GetSkills,
        ICollection<GetEducationInResumeDto> GetEducation,
        ICollection<GetExperienceInResumeDto> GetExperience
        );
    
}
