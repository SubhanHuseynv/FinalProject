using JobSearch.Application.Interfaces.Services;
using JobSearch.Infrastructure.Implementations.Services;
using JobSearch.Infrastructure.Options;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Infrastructure
{
    public static class ServiceRegistration
    {
        public static IServiceCollection AddInfrastructureServices(this IServiceCollection services,IConfiguration configuration)
        {

            services.Configure<CloudinarySettings>(configuration.GetSection("CloudinarySettings"));
            services.Configure<AzureBlobStorage>(configuration.GetSection("AzureBlobStorage"));

            services.AddScoped<ITokenService, TokenService>();
            services.AddScoped<IEmailService, EmailService>();
            services.AddScoped<IAzureFileService, AzureFileService>();
            services.AddScoped<ICloudinaryFileService, CloudinaryFileService>();

            services.AddAuthentication(
                opt =>
                {
                    opt.DefaultAuthenticateScheme=JwtBearerDefaults.AuthenticationScheme;
                    opt.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
                }
                
                ).AddJwtBearer(
                opt=> {
                    opt.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,


                        ValidIssuer = configuration["JWT:issuer"],
                        ValidAudience = configuration["JWT:audience"],
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.ASCII.GetBytes(configuration["JWT:secretKey"])),
                        LifetimeValidator = (_, exp, token, _) =>exp != null && token != null? exp > DateTime.UtcNow:false

                    };
                    opt.Events = new JwtBearerEvents
                    {
                        OnMessageReceived = context =>
                        {
                            context.Token = context.Request.Cookies["token"];
                            return Task.CompletedTask;
                        }
                    };
                });

            return services;
        }
    }
}
