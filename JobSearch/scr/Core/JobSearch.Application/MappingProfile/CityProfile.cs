using AutoMapper;
using JobSearch.Application.DTOs.Location.City;
using JobSearch.Domain.Entities;


namespace JobSearch.Application.MappingProfile
{
    internal class CityProfile:Profile
    {
        public CityProfile()
        {

            CreateMap<City, GetCityItemDto>();
            CreateMap<City, GetCityDto>();

            CreateMap<PostCityDto, City>();
            CreateMap<PutCityDto, City>();
        }
    }
}
