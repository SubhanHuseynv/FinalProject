using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record GetEmployerInUpdateProfileDto
    (
        string About,
        int CompanySize,
        string? Addres,
        string? MapAddress,
        int CityId
        );
}
