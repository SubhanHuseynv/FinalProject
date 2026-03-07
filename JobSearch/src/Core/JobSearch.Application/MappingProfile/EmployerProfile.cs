using AutoMapper;
using JobSearch.Application.DTOs.Employer;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class EmployerProfile:Profile
    {
        public EmployerProfile()
        {
            CreateMap<EmployerUser, GetEmployerItemDto>()
                .ForCtorParam(nameof(GetEmployerItemDto.SecureUrl),opt=>opt.MapFrom(e=>e.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetEmployerItemDto.Name),opt=>opt.MapFrom(e=>e.AppUser.Name))
                .ForCtorParam(nameof(GetEmployerItemDto.CityName), opt => opt.MapFrom(e => e.City.Name))
                .ForCtorParam(nameof(GetEmployerItemDto.CountryName), opt => opt.MapFrom(e => e.City.Country.Name))
                .ForCtorParam(nameof(GetEmployerItemDto.JobCount),opt=>opt.MapFrom(e=>e.Jobs.Count()));

            CreateMap<EmployerUser, GetEmployerDto>()
                .ForCtorParam(nameof(GetEmployerDto.Name), opt => opt.MapFrom(e => e.AppUser.Name))
                .ForCtorParam(nameof(GetEmployerDto.SecureUrl), opt => opt.MapFrom(e => e.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetEmployerDto.Email), opt => opt.MapFrom(e => e.AppUser.Email))
                .ForCtorParam(nameof(GetEmployerDto.Links), opt => opt.MapFrom(e => e.AppUser.Links))
                .ForCtorParam(nameof(GetEmployerDto.CityName), opt => opt.MapFrom(e => e.City.Name))
                .ForCtorParam(nameof(GetEmployerDto.CountryName), opt => opt.MapFrom(e => e.City.Country.Name))
                .ForCtorParam(nameof(GetEmployerDto.CreatedAt), opt => opt.MapFrom(e => e.CreatedAt))
                .ForCtorParam(nameof(GetEmployerDto.Jobs),opt=>opt.MapFrom(e=>e.Jobs))
                .ForCtorParam(nameof(GetEmployerDto.Link),opt=>opt.MapFrom(e=>e.AppUser.Links.FirstOrDefault()))
                .ForCtorParam(nameof(GetEmployerDto.Categories),opt=>opt.MapFrom(e=>e.Jobs
                .Select(j=>j.Category.Name).Distinct()))
                .ForCtorParam(nameof(GetEmployerDto.JobCount),opt=>opt.MapFrom(jc=>jc.Jobs.Count()));

        }
    }
}
