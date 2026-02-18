using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Job
{
    public record PostJobDto(
        string Name,
        string Description,
        int Range,
        int minSalary,
        int maxSalary,
        int Expertise,
        int JobType,
        int Experience,
        int DeadlineType,
        long CategoryId,
        long EmployerUserId,
        DateTime EndedAt,
        List<string> Benefits,
        List<string> RequiredSkills,
        List<string> Responsibilities,
        ICollection<long> SkillIds
        );
   
}
