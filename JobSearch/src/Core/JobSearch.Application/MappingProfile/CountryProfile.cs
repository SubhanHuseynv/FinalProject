using AutoMapper;
using JobSearch.Application.DTOs.Location.Country;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class CountryProfile:Profile
    {
        public CountryProfile()
        {
            CreateMap<Country,GetCountryItemDto>()
                .ForCtorParam(nameof(GetCountryItemDto.CityCount),opt=>opt.MapFrom(c=>c.Cities.Count));
            CreateMap<Country, GetCountryDto>()
                .ForCtorParam(nameof(GetCountryDto.getCities), opt => opt.MapFrom(c => c.Cities));

            CreateMap<PostCountryDto, Country>();
            CreateMap<PutCountryDto, Country>();

            CreateMap<Country, GetCountryInCityDto>();
        }
    }
}
