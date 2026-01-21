using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.Location.Country
{
    public record GetCountryItemDto(long Id,string Name,int CityCount);
    
}
