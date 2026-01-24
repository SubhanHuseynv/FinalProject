using JobSearch.Application.Interfaces.Repositories;
using AA = JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services;
using BB = JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repositories;
using A =  JobSearch.Persistence.Implementations.Repositories.BlogPage;
using JobSearch.Persistence.Implementations.Repository;
using JobSearch.Persistence.Implementations.Services;
using B = JobSearch.Persistence.Implementations.Services.BlogPage;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;


namespace JobSearch.Persistence
{
    public static class ServiceRegistration
    {
        public static IServiceCollection AddPersistenceServices(this IServiceCollection services,IConfiguration config)
        {
            services.AddDbContext<AppDbContext>(opt=>opt.UseSqlServer(config.GetConnectionString("default")));

            services.AddIdentity<AppUser, IdentityRole>(opt =>
            {
                opt.Password.RequiredLength = 8;
                opt.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(3);
                opt.Lockout.MaxFailedAccessAttempts = 5;
                opt.Lockout.AllowedForNewUsers = true;
                opt.User.RequireUniqueEmail = true;
            }
                ).AddDefaultTokenProviders().AddEntityFrameworkStores<AppDbContext>();

            services.AddScoped<IJobService, JobService>();
            services.AddScoped<IJobRepository, JobRepository>();


            services.AddScoped<ICategoryRepository, CategoryRepository>();
            services.AddScoped<ICategoryService, CategoryService>();

            services.AddScoped<ISkillRepository,  SkillRepository>();
            services.AddScoped<ISkillService, SkillService>();

            services.AddScoped<ICityRepository, CityRepository>();
            services.AddScoped<ICityService, CityService>();

            services.AddScoped<ICountryRepository, CountryRepository>();
            services.AddScoped<ICountryService, CountryService>();


            services.AddScoped<AA.ITagRepository, A.TagRepository>();
            services.AddScoped<BB.ITagService, B.TagService>();

            services.AddScoped<AA.ICategoryRepository, A.CategoryRepository>();
            services.AddScoped<BB.ICategoryService, B.CategoryService>();


            services.AddScoped<IAccountService, AccountService>();

            return services;

        }
        


    }
}
