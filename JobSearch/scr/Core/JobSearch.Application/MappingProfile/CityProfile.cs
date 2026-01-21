using AutoMapper;
using JobSearch.Application.DTOs.Location.City;
using JobSearch.Domain.Entities;


namespace JobSearch.Application.MappingProfile
{
    internal class CityProfile:Profile
    {
        public CityProfile()
        {

            CreateMap<City, GetCityItemDto>()
                .ForCtorParam(nameof(GetCityItemDto.CountryName),opt=>opt.MapFrom(c=>c.Country.Name));
            CreateMap<City, GetCityDto>()
                .ForCtorParam(nameof(GetCityDto.country),opt=>opt.MapFrom(c=>c.Country));

            CreateMap<PostCityDto, City>()
                .ForMember(nameof(City.CountryId),opt=>opt.MapFrom(c=>c.CountryId));
            CreateMap<PutCityDto, City>()
                .ForMember(nameof(City.CountryId),opt=>opt.MapFrom(c=>c.CountryId));

            CreateMap<City, GetCityInCountry>();
        }
    }
}
