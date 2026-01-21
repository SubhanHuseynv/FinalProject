

using JobSearch.Application.DTOs.Location.Country;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICountryService
    {


        Task<IReadOnlyList<GetCountryItemDto>> GetAllAsync();
        Task<GetCountryDto> GetByIdAsync(long id);


        Task CreateAsync(PostCountryDto countryDto);

        Task UpdateAsync(long id, PutCountryDto countryDto);


        Task DeleteAsync(long id);

    }
}
