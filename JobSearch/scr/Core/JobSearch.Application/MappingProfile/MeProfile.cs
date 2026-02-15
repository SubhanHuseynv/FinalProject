using AutoMapper;
using JobSearch.Application.DTOs.Candidate;
using JobSearch.Application.DTOs.Employer;
using JobSearch.Application.DTOs.Profil;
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
    internal class MeProfile : Profile
    {
        public MeProfile()
        {
            CreateMap<AppUser, GetProfileDto>()
                .ForMember(nameof(GetProfileDto.GetEmployer), opt => opt.MapFrom(a => a.Employer))
                .ForMember(nameof(GetProfileDto.GetCandidate), opt => opt.MapFrom(a => a.Candidate));


            CreateMap<EmployerUser, GetEmployerInProfilDto>()
                .ForCtorParam(nameof(GetEmployerInProfilDto.CityName), opt => opt.MapFrom(e => e.City.Name))
                .ForCtorParam(nameof(GetEmployerInProfilDto.CountryName), opt => opt.MapFrom(e => e.City.Country.Name));
            CreateMap<CandidateUser, GetCandidateInProfileDto>()
                .ForMember(nameof(GetCandidateInProfileDto.Surname),opt=>opt.MapFrom(c=>c.AppUser.Surname))
                .ForMember(nameof(GetCandidateInProfileDto.CityName),opt=>opt.MapFrom(c=>c.City.Name))
                .ForMember(nameof(GetCandidateInProfileDto.CountryName),opt=>opt.MapFrom(c=>c.City.Country.Name))
                .ForMember(nameof(GetCandidateInProfileDto.GetSkills),opt=>opt.MapFrom(c=>c.CandidateSkills
                .Select(cs=>new GetSkillInCandidateDto(cs.SkillId,cs.Skill.Name))));

            CreateMap<MyResume, GetResumeDto>()
                .ForCtorParam(nameof(GetResumeDto.GetExperience), opt => opt.MapFrom(r => r.Experiences))
                .ForCtorParam(nameof(GetResumeDto.GetEducation), opt => opt.MapFrom(r => r.Educations))
                .ForCtorParam(nameof(GetResumeDto.GetCV), opt => opt.MapFrom(r => r.CVs));

            CreateMap<PutProfdfdileDto, AppUser>()
              .ForMember(nameof(AppUser.Candidate), opt =>
              {
                  opt.Condition((u, a) => a.Candidate != null);
                  opt.MapFrom(p => p.GetCandidate);
              })
              .ForMember(nameof(AppUser.Employer), opt =>
              {
                  opt.Condition((u, a) => a.Employer != null);
                  opt.MapFrom(p => p.GetEmployer);
              })
            .ForMember(nameof(AppUser.Profile), opt => opt.Ignore());


            CreateMap<GetEmployerInPutProfileDto, EmployerUser>();
            CreateMap<PutCandidateInPutProfileDto, CandidateUser>()
                .ForMember(nameof(CandidateUser.CandidateSkills),opt=>opt.MapFrom(c=>c.SkillIds
                .Select(si=> new CandidateSkill { SkillId =si })));
        }
    }
}
  //.BeforeMap((u, a) =>
  // {
  //     if (u.GetCandidate is not null)
  //     {
  //         a.Candidate = null;
  //     }
  // })