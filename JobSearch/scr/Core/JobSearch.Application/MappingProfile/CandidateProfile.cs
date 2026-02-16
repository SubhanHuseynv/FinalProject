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
    internal class CandidateProfile:Profile
    {
        public CandidateProfile()
        {
            CreateMap<CandidateUser, GetCandidateItemDto>()
                .ForCtorParam(nameof(GetCandidateItemDto.Surname),opt=>opt.MapFrom(c=>c.AppUser.Surname))
                .ForCtorParam(nameof(GetCandidateItemDto.Name),opt=>opt.MapFrom(c=>c.AppUser.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.Profile),opt=>opt.MapFrom(c=>c.AppUser.Profile))
                .ForCtorParam(nameof(GetCandidateItemDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.CountryName), opt => opt.MapFrom(c => c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateItemDto.GetSkills),opt=>opt.MapFrom(c=>c.CandidateSkills
                .Select(cs=>new GetSkillInCandidateDto(cs.SkillId,cs.Skill.Name))));

            CreateMap<CandidateUser, GetCandidateDto>()
                .ForCtorParam(nameof(GetCandidateDto.Name), opt => opt.MapFrom(c => c.AppUser.Name))
                .ForCtorParam(nameof(GetCandidateDto.Surname), opt => opt.MapFrom(c => c.AppUser.Surname))
                .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(c => c.AppUser.Links))
                .ForCtorParam(nameof(GetCandidateDto.Profile), opt => opt.MapFrom(c => c.AppUser.Profile))
                .ForCtorParam(nameof(GetCandidateDto.Email), opt => opt.MapFrom(c => c.AppUser.Email))
                .ForCtorParam(nameof(GetCandidateDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateDto.CountryName), opt => opt.MapFrom(c => c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(c => c.AppUser.Links))
                .ForCtorParam(nameof(GetCandidateDto.Overview), opt => opt.MapFrom(c => c.Resume.Overview))
                .ForCtorParam(nameof(GetCandidateDto.Cv),opt=>opt.MapFrom(c=>c.Resume.CVs.FirstOrDefault(c=>c.IsPrimary==true).CVs))
                .ForCtorParam(nameof(GetCandidateDto.GetExperience), opt => opt.MapFrom(c => c.Resume.Experiences))
                .ForCtorParam(nameof(GetCandidateDto.GetEducation), opt => opt.MapFrom(c => c.Resume.Educations))
                .ForCtorParam(nameof(GetCandidateDto.GetSkills), opt => opt.MapFrom(c => c.CandidateSkills
                .Select(cs => new GetSkillInCandidateDto(cs.SkillId, cs.Skill.Name))));




            CreateMap<Experience, GetExperienceDto>();
            CreateMap<Education, GetEducationDto>()
                .ForCtorParam(nameof(GetEducationDto.SchoolName), opt => opt.MapFrom(e => e.School.Name));







            //CreateMap<CandidateUser, GetCandidateDto>()
            //    .ForCtorParam(nameof(GetCandidateDto.Links), opt => opt.MapFrom(a => a.AppUser.Links))
            //    .ForCtorParam(nameof(GetCandidateDto.MaxExpectedSalary), opt => opt.MapFrom(a => a.MaxExpectedSalary))
            //    .ForCtorParam(nameof(GetCandidateDto.Headline), opt => opt.MapFrom(a => a.Headline))
            //    .ForCtorParam(nameof(GetCandidateDto.Gender), opt => opt.MapFrom(a => a.Gender))
            //    .ForCtorParam(nameof(GetCandidateDto.Age), opt => opt.MapFrom(a => a.Age))
            //    .ForCtorParam(nameof(GetCandidateDto.MinExpectedSalary), opt => opt.MapFrom(a => a.MinExpectedSalary))
            //    .ForCtorParam(nameof(GetCandidateDto.Overview), opt => opt.MapFrom(a => a.Resume.Overview))
            //    .ForCtorParam(nameof(GetCandidateDto.CityName), opt => opt.MapFrom(a => a.City.Name))
            //    .ForCtorParam(nameof(GetCandidateDto.CountryName), opt => opt.MapFrom(a => a.City.Country.Name))
            //    .ForCtorParam(nameof(GetCandidateDto.GetSkills), opt => opt.MapFrom(a => a.CandidateSkills
            //    .Select(cs => new GetSkillInCandidateDto(cs.SkillId, cs.Skill.Name))));
            //.ForCtorParam(nameof(GetCandidateDto.GetEducation),opt=>opt.MapFrom(a=>a.Candidate.Resume.Educations
            //.Select(e=>new GetEducationInResumeDto(e.Id,e.Degree,e.Field,e.StartDate,e.EndDate,e.Description,e.School.Name,e.School.Image))))
            //.ForCtorParam(nameof(GetCandidateDto.GetExperience),opt=>opt.MapFrom(a=>a.Candidate.Resume.Experiences
            //.Select(e=>new GetExperienceInResumeDto(e.Id,e.Title,e.Company,e.StartDate,e.EndDate.Value,e.IsCurrent,e.Description))));









            //CreateMap<MyResume, GetResumeInCandidateDto>()
            //    .ForCtorParam(nameof(GetResumeDto.GetExperience), opt => opt.MapFrom(r => r.Experiences))
            //    .ForCtorParam(nameof(GetResumeDto.GetEducation), opt => opt.MapFrom(r => r.Educations))
            //    .ForCtorParam(nameof(GetResumeDto.GetCV), opt => opt.MapFrom(r => r.CVs.FirstOrDefault(c=>c.IsPrimary ==true)));







            //CreateMap<Experience, GetExperienceInResumeDto>();
            //CreateMap<Education, GetEducationInResumeDto>();
        }
    }
}
