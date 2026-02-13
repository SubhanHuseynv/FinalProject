using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record GetEducationInResumeDto
   (
        long Id,
        string Degree,
        string Field,
        DateOnly StartDate,
        DateOnly EndDate,
        string Description,
        string SchoolName,
        string SchoolProfile
        );
}
