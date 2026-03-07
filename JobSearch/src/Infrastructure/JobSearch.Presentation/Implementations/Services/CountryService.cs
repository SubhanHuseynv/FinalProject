using AutoMapper;
using JobSearch.Application.DTOs.Location.Country;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CountryService:ICountryService
    {
        private readonly ICountryRepository _repository;
        private readonly IMapper _mapper;

        public CountryService(ICountryRepository repository,IMapper mapper) 
        {
            _repository = repository;
            _mapper = mapper;
        }


        public async Task<IReadOnlyList<GetCountryItemDto>> GetAllAsync()
        {
            IReadOnlyList<Country> countries= await _repository.GetAllAsync(includes:nameof(Country.Cities));
            return _mapper.Map<IReadOnlyList<GetCountryItemDto>>(countries);
        }

        public async Task<GetCountryDto> GetByIdAsync(long id)
        {
            Country country= await _repository.GetByIdAsync(id,includes:nameof(Country.Cities));
            if(country is null)
            {
                throw new Exception("This entity not found");
            }
            return _mapper.Map<GetCountryDto>(country);
        }

        public async Task CreateAsync(PostCountryDto countryDto)
        {
           bool resultName = await _repository.AnyAsync(c=>c.Name == countryDto.Name);
            if (resultName)
                throw new Exception("This name already exists");

            _repository.Create(_mapper.Map<Country>(countryDto));
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id,PutCountryDto countryDto)
        {
            Country country=await _repository.GetByIdAsync(id,includes: nameof(Country.Cities));
            if (country is null)
                throw new Exception("This entity not found");

            bool resultName = await _repository.AnyAsync(c => c.Name == countryDto.Name && c.Id!=id);
            if (resultName)
                throw new Exception("This name already exists");

            _repository.Update(_mapper.Map(countryDto,country));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            Country country = await _repository.GetByIdAsync(id);
            if (country is null)
                throw new Exception("This entity not found");
            _repository.Delete(country);
            await _repository.SaveChangesAsync();
        }
    }
}
