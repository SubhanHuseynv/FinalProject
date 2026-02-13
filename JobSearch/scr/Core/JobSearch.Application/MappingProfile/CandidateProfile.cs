using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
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
    internal class CandidateProfile:Profile
    {
        public CandidateProfile()
        {
            CreateMap<AppUser, GetCandidateItemDto>()
                .ForCtorParam(nameof(GetCandidateItemDto.Headline),opt=>opt.MapFrom(a=>a.Candidate.Headline))
                .ForCtorParam(nameof(GetCandidateItemDto.Surname), opt => opt.MapFrom(a => a.Surname))
                .ForCtorParam(nameof(GetCandidateItemDto.MinExpectedSalary), opt => opt.MapFrom(a => a.Candidate.MinExpectedSalary))
                .ForCtorParam(nameof(GetCandidateItemDto.MaxExpectedSalary), opt => opt.MapFrom(a => a.Candidate.MaxExpectedSalary))
                .ForCtorParam(nameof(GetCandidateItemDto.CityName), opt => opt.MapFrom(a => a.Candidate.City.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.CountryName), opt => opt.MapFrom(a => a.Candidate.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.GetSkills),opt=>opt.MapFrom(a=>a.Candidate.CandidateSkills
                .Select(cs=>new GetSkillInCandidateDto(cs.SkillId,cs.Skill.Name))));

            CreateMap<AppUser, GetCandidateDto>()
                .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(a => a.Links))
                .ForCtorParam(nameof(GetCandidateDto.MaxExpectedSalary), opt => opt.MapFrom(a => a.Candidate.MaxExpectedSalary))
                .ForCtorParam(nameof(GetCandidateDto.Headline), opt => opt.MapFrom(a => a.Candidate.Headline))
                .ForCtorParam(nameof(GetCandidateDto.Gender),opt=>opt.MapFrom(a=>a.Candidate.Gender))
                .ForCtorParam(nameof(GetCandidateDto.Age), opt => opt.MapFrom(a => a.Candidate.Age))
                .ForCtorParam(nameof(GetCandidateDto.MinExpectedSalary), opt => opt.MapFrom(a => a.Candidate.MinExpectedSalary))
                .ForCtorParam(nameof(GetCandidateDto.Overview), opt => opt.MapFrom(a => a.Candidate.Resume.Overview))
                .ForCtorParam(nameof(GetCandidateDto.CityName), opt => opt.MapFrom(a => a.Candidate.City.Name))
                .ForCtorParam(nameof(GetCandidateDto.CountryName), opt => opt.MapFrom(a => a.Candidate.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateDto.GetSkills), opt => opt.MapFrom(a => a.Candidate.CandidateSkills
                .Select(cs => new GetSkillInCandidateDto(cs.SkillId, cs.Skill.Name))))
                .ForCtorParam(nameof(GetCandidateDto.GetEducation),opt=>opt.MapFrom(a=>a.Candidate.Resume.Educations
                .Select(e=>new GetEducationInResumeDto(e.Id,e.Degree,e.Field,e.StartDate,e.EndDate,e.Description,e.School.Name,e.School.Image))))
                .ForCtorParam(nameof(GetCandidateDto.GetExperience),opt=>opt.MapFrom(a=>a.Candidate.Resume.Experiences
                .Select(e=>new GetExperienceInResumeDto(e.Id,e.Title,e.Company,e.StartDate,e.EndDate.Value,e.IsCurrent,e.Description))));



            CreateMap<Experience, GetExperienceInResumeDto>();
            CreateMap<Education, GetEducationInResumeDto>();
        }
    }
}
