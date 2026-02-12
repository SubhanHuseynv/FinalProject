using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployerInProfilDto(
        string About,
        int CompanySize,
        string? Address,
        string? MapAddress,
        string CityName,
        string CountryName
        );
    
    
}


