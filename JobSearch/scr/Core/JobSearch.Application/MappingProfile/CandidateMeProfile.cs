using AutoMapper;
using JobSearch.Application.DTOs.CandidateProfile;
using JobSearch.Domain.Entities;


namespace JobSearch.Application.MappingProfile
{
    internal class CandidateMeProfile:Profile
    {
        public CandidateMeProfile()
        {
            CreateMap<CandidateUser, GetCandidateProfileDto>()
                .ForCtorParam(nameof(GetCandidateProfileDto.Name), opt => opt.MapFrom(c => c.AppUser.Name))
                .ForCtorParam(nameof(GetCandidateProfileDto.Surname), opt => opt.MapFrom(c => c.AppUser.Surname))
                .ForCtorParam(nameof(GetCandidateProfileDto.Profile), opt => opt.MapFrom(c => c.AppUser.Profile))
                .ForCtorParam(nameof(GetCandidateProfileDto.Bio), opt => opt.MapFrom(c => c.AppUser.Bio))
                .ForCtorParam(nameof(GetCandidateProfileDto.Links), opt => opt.MapFrom(c => c.AppUser.Links))
                .ForCtorParam(nameof(GetCandidateProfileDto.IsBlocked), opt => opt.MapFrom(c => c.AppUser.IsBlocked))
                .ForCtorParam(nameof(GetCandidateProfileDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateProfileDto.CountryName), opt => opt.MapFrom(c =>  c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateProfileDto.Skills),opt=>opt.MapFrom(c=>c.CandidateSkills
                .Select(cs=>new GetSkillInCandidateProfileDto(cs.SkillId,cs.Skill.Name))));

            CreateMap<PutCandidateProfileDto, CandidateUser>()
                .ForPath(c => c.Resume.Overview, opt => opt.MapFrom(c => c.Overview))
                .ForMember(nameof(CandidateUser.CandidateSkills), opt => opt.MapFrom(p => p.SkillIds
                .Select(si => new CandidateSkill { SkillId = si })));

        }
    }
}
