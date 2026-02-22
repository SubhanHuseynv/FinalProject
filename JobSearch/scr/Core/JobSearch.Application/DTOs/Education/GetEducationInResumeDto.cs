using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Education
{
    public record GetEducationInResumeDto
   (
        long Id,
        string Degree,
        string Field,
        DateOnly StartDate,
        DateOnly EndDate,
        string Description,
        long SchoolId,
        string SchoolName,
        string SchoolProfile
        );
}
