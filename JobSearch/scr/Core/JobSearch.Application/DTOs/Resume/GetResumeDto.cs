using JobSearch.Application.DTOs.CV;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.DTOs.Experience;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record GetResumeDto
    (
        long Id,
        string Email,
        string Number,
        ICollection<string> Links,
        string Overview,
        IEnumerable<GetCvInResumeDto> GetCV,
        IEnumerable<GetExperienceInResumeDto> GetExperience,
        IEnumerable<GetEducationInResumeDto> GetEducation
        );
}

    