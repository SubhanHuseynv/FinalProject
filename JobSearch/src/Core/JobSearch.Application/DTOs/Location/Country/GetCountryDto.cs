using JobSearch.Application.DTOs.Location.City;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Location.Country
{
    public record GetCountryDto(
        long id,
        string Name,
        ICollection<GetCityInCountry> getCities);
    
}
