using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Application.DTOs.Skill;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Job
{
    public record GetJobInEmployerDto
    (
        long Id,
        string Name,
        DateTime CreatedAt,
        DateTime EndedAt,
        string CreatedBy,
        string Type,
        string CityName,
        string CountryName,
        string Expertise,
        string DeadlineStatus
        );
}
