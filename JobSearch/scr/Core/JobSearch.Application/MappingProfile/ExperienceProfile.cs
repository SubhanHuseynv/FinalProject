using AutoMapper;
using JobSearch.Application.DTOs.Experience;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class ExperienceProfile:Profile
    {
        public ExperienceProfile()
        {
            CreateMap<Experience, GetExperienceItemDto>();
            CreateMap<Experience, GetExperienceDto>();

            CreateMap<PostExperienceDto, Experience>()
                .ForMember(nameof(Experience.EndDate), opt =>
                {
                    opt.Condition((p,e)=>p.IsCurrent==false);
                    opt.MapFrom(e=>e.EndDate);
                });
            CreateMap<PutExperienceDto, Experience>()
                .ForMember(nameof(Experience.EndDate),opt=>
                opt.MapFrom(src => src.IsCurrent ? null : src.EndDate));







            CreateMap<Experience, GetExperienceDto>();

            CreateMap<Experience, GetExperienceInResumeDto>();
        }
    }
}
