using AutoMapper;
using JobSearch.Application.DTOs.Education;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class EducationProfile : Profile
    {
        public EducationProfile()
        {
            CreateMap<Education, GetEducationItemDto>()
                .ForCtorParam(nameof(GetEducationItemDto.GetSchool), opt => opt.MapFrom(e => e.School));

            CreateMap<Education, GetEducationDto>()
                .ForCtorParam(nameof(GetEducationDto.SchoolName), opt => opt.MapFrom(e => e.School.Name));


            CreateMap<PostEducationDto, Education>();
            CreateMap<PutEducationDto, Education>();







            CreateMap<Education, GetEducationDto>()
               .ForCtorParam(nameof(GetEducationDto.SchoolName), opt => opt.MapFrom(e => e.School.Name));

            CreateMap<Education, GetEducationInResumeDto>()
                .ForCtorParam(nameof(GetEducationInResumeDto.SchoolName), opt => opt.MapFrom(e => e.School.Name))
                .ForCtorParam(nameof(GetEducationInResumeDto.SchoolProfile), opt => opt.MapFrom(e => e.School.SecureUrl));
        }
    }
}
