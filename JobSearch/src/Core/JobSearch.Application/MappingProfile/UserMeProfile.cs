using AutoMapper;
using JobSearch.Application.DTOs.UserProfile;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class UserMeProfile:Profile
    {
        public UserMeProfile()
        {
            CreateMap<AppUser, GetUserProfileDto>()
                .ForMember(nameof(AppUser.Surname), opt =>
                {
                    opt.Condition((p, a) => a.Surname != null);
                    opt.MapFrom(c => c.Surname);
                });

            CreateMap<PutUserProfileDto, AppUser>()
                .ForMember(nameof(AppUser.Profile),opt=>opt.Ignore());
                
        }
    }
}
