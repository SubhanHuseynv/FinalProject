//using AutoMapper;
//using JobSearch.Application.DTOs.Admin;
//using JobSearch.Application.DTOs.Candidate;
//using JobSearch.Application.DTOs.Employer;
//using JobSearch.Domain.Entities;
//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;

//namespace JobSearch.Application.MappingProfile
//{
//    internal class UserManagerProfile:Profile
//    {
//        public UserManagerProfile()
//        {
//            CreateMap<AppUser, GetUserItemDto>()
//                .ForCtorParam(nameof(GetUserItemDto.Name), opt => opt.MapFrom(_ => (string)null))
//                .ForCtorParam(nameof(GetUserItemDto.Name), opt => opt.MapFrom(_ => (string)null))
//                .ForCtorParam(nameof(GetUserItemDto.Surname), opt => opt.MapFrom(_ => (string)null));
//            //.ForCtorParam(nameof(GetUserItemDto.Role),opt=>opt.Ignore()); 

//            CreateMap<CandidateUser, GetCandidateInRegisterDto>();
//            CreateMap<EmployerUser, GetEmployerInRegisterDto>();
            
//        }
//    }
//}
