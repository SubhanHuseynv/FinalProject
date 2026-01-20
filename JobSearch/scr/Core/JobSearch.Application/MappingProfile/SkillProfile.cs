using AutoMapper;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class SkillProfile:Profile
    {
        public SkillProfile()
        {
            CreateMap<Skill, GetSkillItemDto>();
            CreateMap<Skill,GetSkillDto>();

            CreateMap<PostSkillDto, Skill>();
            CreateMap<PutSkillDto, Skill>();
        }
    }
}
