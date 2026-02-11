using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Profil
{
    public record GetEmployerInProfilDto(
        string About,
        int CompanySize,
        string? Addres,
        string? MapAddress,
        string CityName,
        string CountryName
        );
    
    
}


