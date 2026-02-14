using JobSearch.Application.DTOs.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record PutCandidateInPutProfileDto
    (
         string Headline,
         string Surname,
         bool IsShown,
         int? MinExpectedSalary,
         int? MaxExpectedSalery,
         int? Age,
         int? Gender,
         int? CityId,
         ICollection<long>? SkillIds
    );
}
