using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.EmployerProfile
{
    public record PutEmployerProfileDto
    (
        string About,
        int CompanySize,
        string Address,
        string MapAddress,
        long CityId
        );
}
