using AutoMapper;
using JobSearch.Application.DTOs.EmployerProfile;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class EmployerMeProfile:Profile
    {
        public EmployerMeProfile()
        {
            CreateMap<EmployerUser, GetEmployerProfileDto>()
                .ForCtorParam(nameof(GetEmployerProfileDto.Name),opt=>opt.MapFrom(e=>e.AppUser.Name))
                .ForCtorParam(nameof(GetEmployerProfileDto.Bio),opt=>opt.MapFrom(e=>e.AppUser.Bio))
                .ForCtorParam(nameof(GetEmployerProfileDto.Links),opt=>opt.MapFrom(e=>e.AppUser.Links))
                .ForCtorParam(nameof(GetEmployerProfileDto.SecureUrl),opt=>opt.MapFrom(e=>e.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetEmployerProfileDto.PublicId),opt=>opt.MapFrom(e=>e.AppUser.PublicId))
                .ForCtorParam(nameof(GetEmployerProfileDto.ImageName),opt=>opt.MapFrom(e=>e.AppUser.Profile))
                .ForCtorParam(nameof(GetEmployerProfileDto.IsBlocked),opt=>opt.MapFrom(e=>e.AppUser.IsBlocked))
                .ForCtorParam(nameof(GetEmployerProfileDto.CityId),opt=>opt.MapFrom(e=>e.CityId))
                .ForCtorParam(nameof(GetEmployerProfileDto.CityName),opt=>opt.MapFrom(e=>e.City.Name))
                .ForCtorParam(nameof(GetEmployerProfileDto.CountryName),opt=>opt.MapFrom(e=>e.City.Country.Name));

            CreateMap<PutEmployerProfileDto, EmployerUser>();
        }
    }
}
