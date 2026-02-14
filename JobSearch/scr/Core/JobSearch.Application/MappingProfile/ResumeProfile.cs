using AutoMapper;
using JobSearch.Application.DTOs.CV;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.DTOs.Experience;
using JobSearch.Application.DTOs.Resume;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class ResumeProfile:Profile
    {
        public ResumeProfile()
        {
            CreateMap<MyResume, GetResumeDto>()
            .ForCtorParam(nameof(GetResumeDto.GetEducation), opt => opt.MapFrom(r => r.Educations))
            .ForCtorParam(nameof(GetResumeDto.GetExperience), opt => opt.MapFrom(r => r.Experiences))
            .ForCtorParam(nameof(GetResumeDto.GetCV), opt => opt.MapFrom(r => r.CVs));

            CreateMap<PutResumeDto, MyResume>();
                



            CreateMap<Education, GetEducationInResumeDto>()
                .ForCtorParam(nameof(GetEducationInResumeDto.SchoolName),opt=>opt.MapFrom(e=>e.School.Name))
                .ForCtorParam(nameof(GetEducationInResumeDto.SchoolProfile), opt => opt.MapFrom(e => e.School.Image));

            CreateMap<Experience, GetExperienceInResumeDto>();
            CreateMap<CV,GetCvInResumeDto>();
        }
    }
}
