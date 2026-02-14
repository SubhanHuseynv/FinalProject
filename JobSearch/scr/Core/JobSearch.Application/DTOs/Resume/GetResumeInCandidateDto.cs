using JobSearch.Application.DTOs.CV;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.DTOs.Experience;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record GetResumeInCandidateDto
    (
         long Id,
        string Email,
        string Number,
        IEnumerable<string> Links,
        string Overview,
        GetCvInResumeDto GetCV,
        ICollection<GetExperienceInResumeDto> GetExperience,
        ICollection<GetEducationInResumeDto> GetEducation
        );
}
