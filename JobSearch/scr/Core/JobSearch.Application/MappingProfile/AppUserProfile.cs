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
    internal class AppUserProfile : Profile
    {
        
        public AppUserProfile()
        {

            CreateMap<RegisterDto, AppUser>()
                .ForMember(nameof(AppUser.Employer), opt => opt.MapFrom(r => r.GetEmployer))
                .ForMember(nameof(AppUser.Name),opt=>opt.MapFrom(r=>r.Name.Capitalize()))
                .ForMember(nameof(AppUser.Surname),opt=>opt.Ignore())
                .ForMember(nameof(AppUser.Profile),opt=>opt.Ignore())
                .ForMember(nameof(AppUser.Candidate), opt => opt.MapFrom(r => r.GetCandidate))
                .ForMember(nameof(AppUser.Links), opt => opt.Ignore());


            CreateMap<GetCandidateInRegisterDto, CandidateUser>();
            CreateMap<GetEmployerInRegisterDto, EmployerUser>();
              
        }
       

    }
}
