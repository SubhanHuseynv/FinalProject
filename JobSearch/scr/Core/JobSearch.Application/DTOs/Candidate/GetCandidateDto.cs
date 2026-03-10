using JobSearch.Application.DTOs.CV;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.DTOs.Experience;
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
        string CityName,
        string CountryName,
        string SecureUrl,
        int Age,
        string Gender,
        int MinExpectedSalary,
        int MaxExpectedSalary,
        string Link,
        IEnumerable<string> Links,
        ICollection<GetSkillDto> GetSkills,

        string Email,
        string Overview,
        string Cv,
        ICollection<GetExperienceInResumeDto> GetExperience,
        ICollection<GetEducationInResumeDto> GetEducation
        );
    
}
