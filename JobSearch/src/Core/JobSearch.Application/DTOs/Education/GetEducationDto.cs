using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Education
{
    public record GetEducationDto(
        long id,
        string SchoolName,
        string Degree,
        string Field,
        DateTime StartDate,
        DateTime EndDate,
        string Description);
}
