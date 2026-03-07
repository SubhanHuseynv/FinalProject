using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployerItemDto
    (
       long id,
        string SecureUrl,
        string Name,
        string CityName,
        string CountryName,
        int JobCount
    );
}
