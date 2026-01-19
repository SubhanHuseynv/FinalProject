using AutoMapper;
using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Job;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class JobProfile:Profile
    {
        public JobProfile()
        {
            CreateMap<Job, GetJobInCategoryDto>();

            CreateMap<Job, GetJobItemDto>()
                .ForCtorParam(nameof(GetJobItemDto.Country), opt => opt.MapFrom(c => c.Country.Name))
                .ForCtorParam(nameof(GetJobItemDto.CategoryName), opt => opt.MapFrom(c => c.Category.Name))
                .ForCtorParam(nameof(GetJobItemDto.City), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetJobItemDto.Range), opt => opt.MapFrom(c => c.Range))
                .ForCtorParam(nameof(GetJobItemDto.Expertise), opt => opt.MapFrom(c => c.Expertise));

            CreateMap<Job, GetJobDto>()
                .ForCtorParam(nameof(GetJobDto.Country), opt => opt.MapFrom(c => c.Country.Name))
                .ForCtorParam(nameof(GetJobDto.Category), opt => opt.MapFrom(c => c.Category.Name))
                .ForCtorParam(nameof(GetJobDto.City), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetJobDto.Range), opt => opt.MapFrom(c => c.Range))
                .ForCtorParam(nameof(GetJobDto.Expertise), opt => opt.MapFrom(c => c.Expertise))
                .ForCtorParam(nameof(GetJobDto.getSkills),opt=>opt.MapFrom(c=>c.JobSkill));

            CreateMap<Skill, GetSkillInJobDto>();
                

        }
    }
}
