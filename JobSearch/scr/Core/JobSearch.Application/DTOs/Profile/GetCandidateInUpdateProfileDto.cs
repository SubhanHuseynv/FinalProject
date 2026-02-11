using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record GetCandidateInUpdateProfileDto
    (
        string Headline,
        string Surname,
         bool IsShown,
         int? minExpectedSalary,
         int? maxExpectedSalery,
         int? Age,
         int? Gender,
         int? CityId,
         ICollection<long> SkillIds
    );
}
