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
//    internal class MeProfile : Profile
//    {
//        public MeProfile()
//        {
//            CreateMap<UpdateProfilDto, AppUser>()
//                 .ForMember(nameof(AppUser.Employer), opt => opt.Ignore())
//                 .ForMember(nameof(AppUser.Candidate),opt=>opt.Ignore())
//                 .ForMember(nameof(AppUser.Profile),opt=>opt.Ignore())
//                 .ForMember(nameof(AppUser.PasswordHash),opt=>opt.Ignore());
//        }
//    }
//}
