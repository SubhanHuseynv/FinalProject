using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record GetExperienceInResumeDto
    (
        long Id,
        string Title,
        string Company,
        DateOnly StartDate,
        DateOnly EndDate,
        bool IsCurrent,
        string Description
        );
}
