using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.DTOs.Experience;
using JobSearch.Application.DTOs.Resume;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.MappingProfile
{
    internal class CandidateProfile : Profile
    {
        public CandidateProfile()
        {
            CreateMap<CandidateUser, GetCandidateItemDto>()
                .ForCtorParam(nameof(GetCandidateItemDto.Surname), opt => opt.MapFrom(c => c.AppUser.Surname))
                .ForCtorParam(nameof(GetCandidateItemDto.Name), opt => opt.MapFrom(c => c.AppUser.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.SecureUrl), opt => opt.MapFrom(c => c.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetCandidateItemDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.CountryName), opt => opt.MapFrom(c => c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.GetSkills), opt => opt.MapFrom(c => c.CandidateSkills
                .Select(cs => new GetSkillDto(cs.SkillId, cs.Skill.Name))));

            CreateMap<CandidateUser, GetCandidateDto>()
                .ForCtorParam(nameof(GetCandidateDto.Name), opt => opt.MapFrom(c => c.AppUser.Name))
                .ForCtorParam(nameof(GetCandidateDto.Surname), opt => opt.MapFrom(c => c.AppUser.Surname))
                .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(c => c.AppUser.Links))
                .ForCtorParam(nameof(GetCandidateDto.SecureUrl), opt => opt.MapFrom(c => c.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetCandidateDto.Email), opt => opt.MapFrom(c => c.AppUser.Email))
                .ForCtorParam(nameof(GetCandidateDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateDto.CountryName), opt => opt.MapFrom(c => c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateDto.Link),opt=>opt.MapFrom(c=>c.Resume.Links.FirstOrDefault()))
                .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(c => c.Resume.Links))
                .ForCtorParam(nameof(GetCandidateDto.Overview), opt => opt.MapFrom(c => c.Resume.Overview))
                .ForCtorParam(nameof(GetCandidateDto.Cv), opt => opt.MapFrom(c => c.Resume.CVs.FirstOrDefault(c => c.IsPrimary == true).CVs))
                .ForCtorParam(nameof(GetCandidateDto.GetExperience), opt => opt.MapFrom(c => c.Resume.Experiences))
                .ForCtorParam(nameof(GetCandidateDto.GetEducation), opt => opt.MapFrom(c => c.Resume.Educations))
                .ForCtorParam(nameof(GetCandidateDto.GetSkills), opt => opt.MapFrom(c => c.CandidateSkills
                .Select(cs => new GetSkillDto(cs.SkillId, cs.Skill.Name))));

        }
    }
}
