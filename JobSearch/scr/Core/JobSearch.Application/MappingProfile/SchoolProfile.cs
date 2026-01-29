using AutoMapper;
using JobSearch.Application.DTOs.School;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class SchoolProfile:Profile
    {
        public SchoolProfile()
        {
            CreateMap<School, GetSchoolItemDto>();
            CreateMap<School, GetSchoolDto>();

            CreateMap<PostSchoolDto, School>()
                .ForMember(nameof(School.Image), opt => opt.Ignore());
            CreateMap<PutSchoolDto, School>()
                .ForMember(nameof(School.Image), opt => opt.Ignore());

            CreateMap<School, GetSchoolInEducationDto>();
        }
    }
}
