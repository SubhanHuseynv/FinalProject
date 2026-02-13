using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Resume
{
    public record PutResumeDto
    (
        string Number,
        IEnumerable<string> Links,
        string Overview,
        ICollection<long> CvIds,
        ICollection<long> ExperienceIds,
        ICollection<long> EducationIds
        );
}
