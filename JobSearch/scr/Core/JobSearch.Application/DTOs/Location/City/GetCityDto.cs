using JobSearch.Application.DTOs.Location.Country;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Location.City
{
    public record GetCityDto(long Id,string Name,GetCountryInCityDto country);
    
}
