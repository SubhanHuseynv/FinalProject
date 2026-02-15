using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.CandidateProfile
{
    public record PutCandidateProfileDto
    (
         string Headline,
         bool IsShown,
         int? MinExpectedSalary,
         int? MaxExpectedSalary,
         int? Age,
         int? Gender,
         long? CityId,
         ICollection<long>? SkillIds
        );
}
