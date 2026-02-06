//using AutoMapper;
//using JobSearch.Application.DTOs.Profil;
//using JobSearch.Domain.Entities;
//using System;
//using System.Collections.Generic;
//using System.Linq;
//using System.Text;
//using System.Threading.Tasks;

//namespace JobSearch.Application.MappingProfile
//{
//    internal class MeProfile:Profile
//    {
//        public MeProfile()
//        {
//            CreateMap<AppUser, GetProfilDto>()
//                .ForCtorParam(nameof(GetProfilDto.getEmployer),opt=>opt.MapFrom(p=>p.Employer))
//                .ForCtorParam(nameof(GetProfilDto.getCandidate),opt=>opt.MapFrom(()=>(string)null);

//            CreateMap<CandidateUser, GetCandidateInProfileDto>();
//            CreateMap<EmployerUser, GetEmployerInProfilDto>();
//        }
//    }
//}
