using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Education
{
    public record PostEducationDto(string? Degree, 
        string Field, 
        DateOnly StartDate,
        DateOnly EndDate,
        string? Description,
        long SchoolId,
        long ResumeId);
}