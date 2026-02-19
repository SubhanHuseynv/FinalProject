using AutoMapper;
using JobSearch.Application.DTOs.Location.City;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CityService:ICityService
    {
        private readonly ICityRepository _repository;
        private readonly ICountryRepository _countryRepository;
        private readonly IMapper _mapper;

        public CityService(ICityRepository repository 
            ,ICountryRepository countryRepository 
            ,IMapper mapper)
        {
            _repository = repository;
            _countryRepository = countryRepository;
            _mapper = mapper;
        }


        public async Task<IReadOnlyList<GetCityItemDto>> GetAllAsync(long countryId = 0)
        {
            var filters = new List<Expression<Func<City, bool>>>();
            if(countryId > 0)
            {
                filters.Add(c=>c.CountryId == countryId);
            }
            IReadOnlyList<City> cities = await _repository.GetAllAsync(
                includes:nameof(City.Country),
                filters:filters);
            return _mapper.Map<IReadOnlyList<GetCityItemDto>>(cities);
        }
        public async Task<GetCityDto> GetByIdAsync(long id)
        {
            City city = await _repository.GetByIdAsync(id,includes:nameof(City.Country));
            if (city == null)
                throw new Exception("This entity not found");
            return _mapper.Map<GetCityDto>(city);
        }
        public async Task CreateAsync(PostCityDto cityDto)
        {
            bool resultName = await _repository.AnyAsync(c => c.Name == cityDto.Name);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }
            if (await _countryRepository.GetByIdAsync(cityDto.CountryId) is null)
                throw new Exception("This country does not exists");

            _repository.Create(_mapper.Map<City>(cityDto));
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(long Id, PutCityDto cityDto)
        {
            City city = await _repository.GetByIdAsync(Id,includes: nameof(City.Country));
            if (city is null)
                throw new Exception($"This entity do not exists");

            bool resultName = await _repository.AnyAsync(c => c.Name == cityDto.Name && c.Id!=Id);
            if (resultName)
            {
                throw new Exception("This entity name already exists");
            }
            if (await _countryRepository.GetByIdAsync(cityDto.CountryId) is null)
                throw new Exception("This country does not exists");

            _repository.Update(_mapper.Map(cityDto, city));
            await _repository.SaveChangesAsync();
        }
        public async Task DeleteAsync(long id)
        {
            City city = await _repository.GetByIdAsync(id);
            if (city is null)
                throw new Exception("This entity not found");

            _repository.Delete(city);
            await _repository.SaveChangesAsync();
        }
    }
}
