using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;


namespace JobSearch.Persistence.Contexts
{
    internal class AppDbContextInitializer
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly UserManager<AppUser> _userManager;
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AppDbContextInitializer(
            RoleManager<IdentityRole> roleManager,
            UserManager<AppUser> userManager,
            AppDbContext context,
            IConfiguration configuration
            )
        {
            _configuration = configuration;
         _roleManager = roleManager;
           _userManager = userManager;
            _context = context;
        }

        public async Task InitializeDbContext()
        {
            // EnsureCreated + Migrate birlikdə boş bazada xəta verir; yalnız Migrate bazanı yaradır və miqrasiyaları tətbiq edir.
            await _context.Database.MigrateAsync();
        }

        public async Task InitializeAdmin()
        {

            var email = _configuration["SeedAdmin:Email"];
            var password = _configuration["SeedAdmin:Password"];
            if (string.IsNullOrWhiteSpace(email) || string.IsNullOrWhiteSpace(password))
                return;

            if (!await _userManager.Users.AnyAsync(u => u.UserName == "admin"))
            {
                AppUser user = new()
                {
                    UserName = "admin",
                    Email = email,
                    Name="Admin",
                    EmailConfirmed = true
                    
                };
                await _userManager.CreateAsync(user, password);
                await _userManager.AddToRoleAsync(user,Roles.Admin.ToString());
            }
        }

        public async Task InitializeRoles()
        {

            foreach(Roles role in Enum.GetValues(typeof(Roles)))
            {
                if (!await _roleManager.RoleExistsAsync(role.ToString()))
                {
                    await _roleManager.CreateAsync(new IdentityRole(role.ToString()));
                }
            }
        }
    }
}
