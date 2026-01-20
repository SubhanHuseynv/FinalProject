using AutoMapper;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.DTOs.Job;
using JobSearch.Domain.Entities;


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
                  .ForCtorParam(nameof(GetJobDto.JobType), opt => opt.MapFrom(j => j.Type))
                  .ForCtorParam(nameof(GetJobDto.ExperienceDemand), opt => opt.MapFrom(j => j.Experience))
                  .ForCtorParam(nameof(GetJobDto.Category), opt => opt.MapFrom(j => j.Category.Name))
                  .ForCtorParam(nameof(GetJobDto.Country), opt => opt.MapFrom(j => j.Country.Name))
                  .ForCtorParam(nameof(GetJobDto.City), opt => opt.MapFrom(j => j.City.Name))
                  .ForCtorParam(nameof(GetJobDto.getSkills), opt => opt.MapFrom(j => j.JobSkill
                  .Select(js => new GetSkillInJobDto(js.Skill.Id,js.Skill.Name))));

            CreateMap<PostJobDto, Job>()
                .ForMember(nameof(Job.Type), opt => opt.MapFrom(c => c.JobType))
                .ForMember(nameof(Job.CategoryId),opt=>opt.MapFrom(c=>c.CategoryId))
                .ForMember(nameof(Job.CountryId),opt=>opt.MapFrom(c=>c.CountryId))
                .ForMember(nameof(Job.CityId),opt=>opt.MapFrom(c=>c.CityId))
                .ForMember(nameof(Job.JobSkill),opt=>opt.MapFrom(c=>c.SkillIds
                .Select(si=>new JobSkill { SkillId=si})));


            CreateMap<PutJobDto,Job>()
                .ForMember(nameof(Job.Type), opt => opt.MapFrom(c => c.JobType))
                .ForMember(nameof(Job.CategoryId), opt => opt.MapFrom(c => c.CategoryId))
                .ForMember(nameof(Job.CountryId), opt => opt.MapFrom(c => c.CountryId))
                .ForMember(nameof(Job.CityId), opt => opt.MapFrom(c => c.CityId))
                .ForMember(j=>j.JobSkill, opt => opt.MapFrom(c => c.SkillIds
                .Select(si => new JobSkill { SkillId = si })));



        }
    }
}
