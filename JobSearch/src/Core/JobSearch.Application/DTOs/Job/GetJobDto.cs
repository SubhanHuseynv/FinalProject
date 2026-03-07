using JobSearch.Application.DTOs.Skill;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Job
{
    public record GetJobDto(long Id,
        string Name,
        string Description,
        DateTime CreatedAt,
        DateTime EndedAt,
        string CreatedBy,
        string Range,
        int minSalary,
        int maxSalary,
        string Expertise,
        string JobType,
        int ExperienceDemand,
        string Category,
        string Country,
        string City,
        string EmployerName,
        string EmployerProfile,
        long EmployerUserId,
        string EmployerLinks,
        string English,
        string DeadlineStatus,
        IEnumerable<string> Benefits,
        IEnumerable<string> RequiredSkills,
        IEnumerable<string> Responsibilities,
        ICollection<GetSkillInJobDto> getSkills

        );
    
    
}