using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Experience
{
    public record PostExperienceDto
    (
         string Title,
        string Company,
        string Description,
        DateOnly StartDate,
        DateOnly? EndDate,
        bool IsCurrent,
        bool IsRemote,
        long ResumeId
        );
}
