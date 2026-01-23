using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Persistence.Contexts;
using JobSearch.Persistence.Implementations.Repositories;
using JobSearch.Persistence.Implementations.Repositories.BlogPage;
using JobSearch.Persistence.Implementations.Repository;
using JobSearch.Persistence.Implementations.Services;
using JobSearch.Persistence.Implementations.Services.BlogPage;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence
{
    public static class ServiceRegistration
    {
        public static IServiceCollection AddPersistenceServices(this IServiceCollection services,IConfiguration config)
        {
            services.AddDbContext<AppDbContext>(opt=>opt.UseSqlServer(config.GetConnectionString("default")));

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


            services.AddScoped<ITagRepository, TagRepository>();
            services.AddScoped<ITagService, TagService>();

            return services;

        }
        


    }
}
