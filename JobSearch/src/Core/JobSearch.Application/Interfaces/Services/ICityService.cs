using JobSearch.Application.DTOs.Location.City;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICityService
    {
        Task<IReadOnlyList<GetCityItemDto>> GetAllAsync(long countryId = 0);
        Task<GetCityDto> GetByIdAsync(long id);

        Task CreateAsync(PostCityDto cityDto);

          Task UpdateAsync(long Id, PutCityDto cityDto);

          Task DeleteAsync(long id);
       
    }
}
