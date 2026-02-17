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
                .ForPath(a=>a.Candidate.Headline,opt=>opt.MapFrom(c=>c.Headline))
                .ForPath(a=>a.Candidate.CreatedBy,opt=>opt.MapFrom(r=>r.Name))
                .ForMember(nameof(CandidateUser.AppUser.Profile),opt=>opt.Ignore());

            CreateMap<EmployerRegisterDto, AppUser>()
                .ForPath(a=>a.Employer.CityId,opt=>opt.MapFrom(e=>e.CityId))
                .ForMember(nameof(AppUser.Profile), opt => opt.Ignore());

              
        }
       

    }
}
