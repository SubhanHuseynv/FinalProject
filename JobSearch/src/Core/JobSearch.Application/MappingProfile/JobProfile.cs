using AutoMapper;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.DTOs.Job;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Application.DTOs.BlogPage.Tag;


namespace JobSearch.Application.MappingProfile
{
    internal class JobProfile:Profile
    {
        public JobProfile()
        {
            CreateMap<Job, GetJobInCategoryDto>();

            CreateMap<Job, GetJobItemDto>()
                .ForCtorParam(nameof(GetJobItemDto.Country), opt => opt.MapFrom(c=>c.Employer.City.Country.Name))
                .ForCtorParam(nameof(GetJobItemDto.CategoryName), opt => opt.MapFrom(c => c.Category.Name))
                .ForCtorParam(nameof(GetJobItemDto.City), opt => opt.MapFrom(c => c.Employer.City.Name))
                .ForCtorParam(nameof(GetJobItemDto.Range), opt => opt.MapFrom(c => c.Range))
                .ForCtorParam(nameof(GetJobItemDto.Expertise), opt => opt.MapFrom(c => c.Expertise))
                .ForCtorParam(nameof(GetJobItemDto.JobType), opt => opt.MapFrom(c => c.Type))
                .ForCtorParam(nameof(GetJobItemDto.EndedAt), opt => opt.MapFrom(c => c.EndDate))
                .ForCtorParam(nameof(GetJobItemDto.EmployerName), opt => opt.MapFrom(c => c.Employer.AppUser.Name))
                .ForCtorParam(nameof(GetJobItemDto.EmployerProfile), opt => opt.MapFrom(c => c.Employer.AppUser.SecureUrl))
                .ForCtorParam(nameof(GetJobItemDto.English), opt => opt.MapFrom(c => c.English.ToString()))
                .ForCtorParam(nameof(GetJobItemDto.DeadlineStatus), opt => opt.MapFrom(c => 
                    (c.EndDate - DateTime.UtcNow).Days < 0 ? "Expired" :
                    (c.EndDate - DateTime.UtcNow).Days == 0 ? "LastDay" :
                    (c.EndDate - DateTime.UtcNow).Days < 5 ? "EndingSoon" :
                    "Aktiv"
                ));

            CreateMap<Job, GetJobDto>()
              
                  .ForCtorParam(nameof(GetJobDto.ExperienceDemand), opt => opt.MapFrom(j => j.Experience))
                   .ForCtorParam(nameof(GetJobDto.JobType), opt => opt.MapFrom(j => j.Type))
                  .ForCtorParam(nameof(GetJobDto.Category), opt => opt.MapFrom(j => j.Category.Name))
                  .ForCtorParam(nameof(GetJobDto.Country), opt => opt.MapFrom(j => j.Employer.City.Country.Name))
                  .ForCtorParam(nameof(GetJobDto.City), opt => opt.MapFrom(j =>  j.Employer.City.Name ))
                  .ForCtorParam(nameof(GetJobDto.EmployerName), opt => opt.MapFrom(j => j.Employer.AppUser.Name ))
                  .ForCtorParam(nameof(GetJobDto.EmployerProfile), opt => opt.MapFrom(j =>  j.Employer.AppUser.SecureUrl))
                  .ForCtorParam(nameof(GetJobDto.EmployerUserId), opt => opt.MapFrom(j => j.EmployerUserId))
                  .ForCtorParam(nameof(GetJobDto.EmployerLinks), opt => opt.MapFrom(j => j.Employer.AppUser.Links.FirstOrDefault()))
                  .ForCtorParam(nameof(GetJobDto.English), opt => opt.MapFrom(j => j.English.ToString()))
                  .ForCtorParam(nameof(GetJobDto.CreatedAt), opt => opt.MapFrom(j => j.CreatedAt))
                   .ForCtorParam(nameof(GetJobDto.CreatedBy), opt => opt.MapFrom(j => j.Employer.AppUserId))
                   .ForCtorParam(nameof(GetJobDto.EndedAt),opt=>opt.MapFrom(j=>j.EndDate))
                   .ForCtorParam(nameof(GetJobDto.getSkills), opt => opt.MapFrom(j => j.JobSkill
                  .Select(js => new GetSkillInJobDto(js.Skill.Id,js.Skill.Name))))
                    .ForCtorParam(nameof(GetJobDto.DeadlineStatus), opt => opt.MapFrom(c =>
                    (c.EndDate - DateTime.UtcNow).Days < 0 ? "Expired" :
                    (c.EndDate - DateTime.UtcNow).Days == 0 ? "LastDay" :
                    (c.EndDate - DateTime.UtcNow).Days < 5 ? "EndingSoon" :
                    "Aktiv"
                ));

            CreateMap<PostJobDto, Job>()
                .ForMember(nameof(Job.Type), opt => opt.MapFrom(c => c.JobType))
                .ForMember(nameof(Job.English), opt => opt.MapFrom(c => (EnglishFluency)c.English))
                .ForMember(nameof(Job.CandidateJob),opt=>opt.Ignore())
                .ForMember(nameof(Job.EndDate),opt=>opt.MapFrom(c=>c.EndedAt))
                .ForMember(nameof(Job.CategoryId),opt=>opt.MapFrom(c=>c.CategoryId))
                .ForMember(nameof(Job.JobSkill),opt=>opt.MapFrom(c=>c.SkillIds
                .Select(si=>new JobSkill { SkillId=si})));


            CreateMap<PutJobDto,Job>()
                .ForMember(nameof(Job.Type), opt => opt.MapFrom(c => c.JobType))
                .ForMember(nameof(Job.English), opt => opt.MapFrom(c => (EnglishFluency)c.English))
                 .ForMember(nameof(Job.CandidateJob), opt => opt.Ignore())
                 .ForMember(nameof(Job.EndDate), opt => opt.MapFrom(c => c.EndedAt))
                .ForMember(nameof(Job.CategoryId), opt => opt.MapFrom(c => c.CategoryId))
                .ForMember(j=>j.JobSkill, opt => opt.MapFrom(c => c.SkillIds
                .Select(si => new JobSkill { SkillId = si })));


            CreateMap<Job, GetJobInEmployerDto>()
                .ForCtorParam(nameof(GetJobInEmployerDto.CityName), opt => opt.MapFrom(j => j.Employer.City.Name ))
                .ForCtorParam(nameof(GetJobInEmployerDto.CountryName), opt => opt.MapFrom(j =>   j.Employer.City.Country.Name))
                .ForCtorParam(nameof(GetJobInEmployerDto.CreatedAt), opt => opt.MapFrom(j => j.CreatedAt))
                .ForCtorParam(nameof(GetJobInEmployerDto.EndedAt), opt => opt.MapFrom(j => j.EndDate))
                .ForCtorParam(nameof(GetJobInEmployerDto.CreatedBy), opt => opt.MapFrom(j => j.Employer.AppUser.Name))
                .ForCtorParam(nameof(GetJobInEmployerDto.DeadlineStatus), opt => opt.MapFrom(c =>
                    (c.EndDate - DateTime.UtcNow).Days < 0 ? "Expired" :
                    (c.EndDate - DateTime.UtcNow).Days == 0 ? "LastDay" :
                    (c.EndDate - DateTime.UtcNow).Days < 5 ? "EndingSoon" :
                    "Aktiv"
                ));
        }
    }
}
