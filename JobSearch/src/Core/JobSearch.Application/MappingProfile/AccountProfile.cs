using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Employer;
using JobSearch.Application.Utilities.Extensions;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class AccountProfile : Profile
    {
        
        public AccountProfile()
        {
            CreateMap<CandidateRegisterDto, AppUser>()
                .ForMember(a => a.UserName, opt => opt.MapFrom(c => c.Username))
                .ForPath(a => a.Candidate.Headline, opt => opt.MapFrom(c => c.Headline))
                .ForPath(a => a.Candidate.CreatedBy, opt => opt.MapFrom(r => r.Name))
                .ForMember(a => a.Profile, opt => opt.Ignore());

            CreateMap<EmployerRegisterDto, AppUser>()
                .ForMember(a => a.UserName, opt => opt.MapFrom(e => e.Username))
                .ForPath(a => a.Employer.CityId, opt => opt.MapFrom(e => e.CityId))
                .ForPath(a => a.Employer.About, opt => opt.MapFrom(e => e.Bio))
                .ForPath(a => a.Employer.CreatedBy, opt => opt.MapFrom(e => e.Name))
                .ForMember(a => a.Profile, opt => opt.Ignore());

              
        }
       

    }
}
