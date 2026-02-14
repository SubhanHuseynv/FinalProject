using JobSearch.Application.DTOs.Resume;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Candidate
{
    public class GetCandidateInProfileDto
    {
        public long Id { get; set; }
        public string Headline { get; set; }
        public string Surname { get; set; }
        public bool ISShown { get; set; }
        public int? MinExpectedSalary { get; set; }
        public int? MaxExpectedSalary { get; set; }
        public int? Age { get; set; }
        public string? Gender { get; set; }
        public string? CityName { get; set; }
        public string? CountryName { get; set; }
        public IReadOnlyList<GetSkillInCandidateDto> GetSkills { get; set; }
    };
}