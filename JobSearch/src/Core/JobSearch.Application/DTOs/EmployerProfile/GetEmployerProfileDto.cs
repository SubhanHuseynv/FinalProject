using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.EmployerProfile
{
    public record GetEmployerProfileDto
    (
        string Name,
        string SecureUrl,
        string Bio,
        IEnumerable<string> Links,
        bool IsBlocked,

        string About,
        int CompanySize,
        string Address,
        string MapAddress,
        long CityId,
        string CityName,
        string CountryName
        );
}

