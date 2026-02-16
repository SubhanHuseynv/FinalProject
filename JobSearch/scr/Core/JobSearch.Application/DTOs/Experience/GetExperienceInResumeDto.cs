using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Experience
{
    public record GetExperienceInResumeDto
    (
        long Id,
        string Title,
        string Company,
        DateOnly StartDate,
        DateOnly EndDate,
        bool IsCurrent,                
        bool IsRemote,
        string Description
        );
}
