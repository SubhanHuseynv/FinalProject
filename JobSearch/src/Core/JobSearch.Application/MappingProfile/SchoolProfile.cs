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
            CreateMap<School, GetSchoolItemDto>()
                .ForCtorParam(nameof(GetSchoolItemDto.ImageSecureUrl),opt=>opt.MapFrom(s=>s.SecureUrl));
            CreateMap<School, GetSchoolDto>();
            CreateMap<PostSchoolDto, School>();
            CreateMap<PutSchoolDto, School>()
                .ForMember(nameof(School.SecureUrl), opt => opt.Ignore())
            .ForMember(nameof(School.Image), opt => opt.Ignore())
            .ForMember(nameof(School.PublicId), opt => opt.Ignore());

            CreateMap<School, GetSchoolInEducationDto>();
        }
    }
}
