using Hangfire;
using Hangfire.Dashboard;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repositories;
using JobSearch.Persistence.Implementations.Repository;
using JobSearch.Persistence.Implementations.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using A = JobSearch.Persistence.Implementations.Repositories.BlogPage;
using AA = JobSearch.Application.Interfaces.Repositories.BlogPage;
using B = JobSearch.Persistence.Implementations.Services.BlogPage;
using BB = JobSearch.Application.Interfaces.Services.BlogPage;


namespace JobSearch.Persistence
{
    public static class ServiceRegistration
    {
        public static IServiceCollection AddPersistenceServices(this IServiceCollection services, IConfiguration config)
        {
            services.AddDbContext<AppDbContext>(opt => opt.UseSqlServer(config.GetConnectionString("default"),
                x => x.MigrationsAssembly("JobSearch.Persistence")));

            services.AddHangfire(opt => opt.UseSqlServerStorage(config.GetConnectionString("default")));
            services.AddHangfireServer();

            services.AddIdentity<AppUser, IdentityRole>(opt =>
            {
                opt.Password.RequiredLength = 8;
                opt.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(5);
                opt.Lockout.MaxFailedAccessAttempts = 5;
                opt.Lockout.AllowedForNewUsers = true;
                opt.User.RequireUniqueEmail = true;
                opt.SignIn.RequireConfirmedEmail = true;

                opt.Tokens.EmailConfirmationTokenProvider = TokenOptions.DefaultEmailProvider;
            }
                ).AddDefaultTokenProviders().AddEntityFrameworkStores<AppDbContext>();

            services.AddHttpContextAccessor();

            services.AddScoped<IJobService, JobService>();
            services.AddScoped<IJobRepository, JobRepository>();


            services.AddScoped<ICategoryRepository, CategoryRepository>();
            services.AddScoped<ICategoryService, CategoryService>();

            services.AddScoped<ISkillRepository, SkillRepository>();
            services.AddScoped<ISkillService, SkillService>();

            services.AddScoped<ICityRepository, CityRepository>();
            services.AddScoped<ICityService, CityService>();

            services.AddScoped<ICountryRepository, CountryRepository>();
            services.AddScoped<ICountryService, CountryService>();


            services.AddScoped<AA.ITagRepository, A.TagRepository>();
            services.AddScoped<BB.ITagService, B.TagService>();

            services.AddScoped<AA.ICategoryRepository, A.CategoryRepository>();
            services.AddScoped<BB.ICategoryService, B.CategoryService>();


            services.AddScoped<AA.IBlogRepository, A.BlogRepository>();
            services.AddScoped<BB.IBlogService, B.BlogService>();

            services.AddScoped<ISchoolRepository, SchoolRepository>();
            services.AddScoped<ISchoolService, SchoolService>();

            services.AddScoped<IEducationRepository, EducationRepository>();
            services.AddScoped<IEducationService, EducationService>();

            services.AddScoped<IEmployerRepository, EmployerRepository>();
            services.AddScoped<ICandidateRepository, CandidateRepository>();

            services.AddScoped<IAccountService, AccountService>();

            services.AddScoped<AppDbContextInitializer>();

            services.AddScoped<IUserManager, UserManager>();

            services.AddScoped<ICVRepository, CVRepository>();
            services.AddScoped<ICVService, CVService>();

            services.AddScoped<IExperienceRepository, ExperienceRepository>();
            services.AddScoped<IExperienceService, ExperienceService>();

            services.AddScoped<IResumeRepository, ResumeRepository>();
            services.AddScoped<IResumeService, ResumeService>();

            services.AddScoped<ICandidateProfileService, CandidateProfileService>();
            services.AddScoped<ICandidateRepository, CandidateRepository>();

            services.AddScoped<IEmployerProfileService, EmployerProfileService>();
            services.AddScoped<IEmployerRepository, EmployerRepository>();
            services.AddScoped<IEmployerService, EmployerService>();

            services.AddScoped<IUserProfileService, UserProfileService>();

            services.AddScoped<ICandidateService, CandidateService>();
            services.AddScoped<ICandidateJobRepository, CandidateJobRepository>();
            services.AddScoped<IJobApplicationService, JobApplicationService>();
            services.AddScoped<ICandidateSavedJobRepository, CandidateSavedJobRepository>();
            services.AddScoped<ISavedJobService, SavedJobService>();

            services.AddScoped<IEmployerCandidateRepository, EmployerCandidateRepository>();
            services.AddScoped<ISavedCandidateService, SavedCandidateService>();

            services.AddScoped<AA.ICommentRepository, A.CommentRepository>();
            services.AddScoped<BB.ICommentService, B.CommentService>();

            services.AddScoped<IBackgroundCleanupService, BackgroundCleanupService>();

            return services;
        }



        public static async Task<IApplicationBuilder> UseDbContextInitializer(this IApplicationBuilder app, IServiceScope scope)
        {
            var initialize = scope.ServiceProvider.GetRequiredService<AppDbContextInitializer>();
            await initialize.InitializeDbContext();
            await initialize.InitializeRoles();
            await initialize.InitializeAdmin();

            return app;
        }

        public static IApplicationBuilder UseHangfire(this IApplicationBuilder app)
        {
            app.UseHangfireDashboard("/hangfire", new DashboardOptions
            {
                Authorization =new[] { new HangfireAdminAuthorization() }
            });
            RecurringJob.AddOrUpdate<IBackgroundCleanupService>("delete-job-execute", service => service.CleanupJob(), Cron.Minutely());

            return app;
        }


    }
}
