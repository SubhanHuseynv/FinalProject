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
                .ForCtorParam(nameof(GetCandidateProfileDto.SecureUrl), opt => opt.MapFrom(c => c.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetCandidateProfileDto.PublicId), opt => opt.MapFrom(c => c.AppUser.PublicId))
                .ForCtorParam(nameof(GetCandidateProfileDto.ImageName), opt => opt.MapFrom(c => c.AppUser.Profile))
                .ForCtorParam(nameof(GetCandidateProfileDto.Bio), opt => opt.MapFrom(c => c.Resume != null ? c.Resume.Overview : c.AppUser.Bio))
                .ForCtorParam(nameof(GetCandidateProfileDto.Links), opt => opt.MapFrom(c => c.AppUser.Links))
                .ForCtorParam(nameof(GetCandidateProfileDto.IsBlocked), opt => opt.MapFrom(c => c.AppUser.IsBlocked))
                .ForCtorParam(nameof(GetCandidateProfileDto.ResumeId), opt => opt.MapFrom(c => c.Resume.Id))
                .ForCtorParam(nameof(GetCandidateProfileDto.CityId),opt=>opt.MapFrom(c=>c.CityId))
                .ForCtorParam(nameof(GetCandidateProfileDto.CityName), opt => opt.MapFrom(c => c.City.Name))
                .ForCtorParam(nameof(GetCandidateProfileDto.CountryName), opt => opt.MapFrom(c =>  c.City.Country.Name))
                .ForCtorParam(nameof(GetCandidateProfileDto.Skills),opt=>opt.MapFrom(c=>c.CandidateSkills
                .Select(cs=>new GetSkillInCandidateProfileDto(cs.SkillId,cs.Skill.Name))));

            CreateMap<PutCandidateProfileDto, CandidateUser>()
                .ForPath(c => c.AppUser.Surname, opt => opt.MapFrom(c => c.Surname))
                .ForPath(c => c.Resume.Overview, opt => opt.MapFrom(c => c.Overview))
                .ForMember(nameof(CandidateUser.CandidateSkills), opt => opt.MapFrom(p => p.SkillIds
                .Select(si => new CandidateSkill { SkillId = si })));

        }
    }
}
