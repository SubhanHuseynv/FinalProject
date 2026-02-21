using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;


namespace JobSearch.Persistence.Contexts
{
    internal class AppDbContextInitializer
    {
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly UserManager<AppUser> _userManager;
        private readonly AppDbContext _context;

        public AppDbContextInitializer(
            RoleManager<IdentityRole> roleManager,
            UserManager<AppUser> userManager,
            AppDbContext context
            )
        {
         _roleManager = roleManager;
           _userManager = userManager;
            _context = context;
        }
        //ilk once migration lar atilir daha sonra ise rollar elave edilir ve
        //sonda da admin teyin olunur
        public async Task InitializeDbContext()
        {
            if (_context.Database.EnsureCreated())
            {
                await _context.Database.MigrateAsync();
            }
        }

        public async Task InitializeAdmin()
        {

            if (!await _userManager.Users.AnyAsync(u => u.UserName == "admin"))
            {
                AppUser user = new()
                {
                    UserName = "admin",
                    Email = "admin123@gmail.com",
                    Name="Admin",
                    EmailConfirmed = true
                    
                };
                await _userManager.CreateAsync(user,"Admin123.");
                await _userManager.AddToRoleAsync(user,Roles.Admin.ToString());
            }
        }
        //bunu istesek biz app setting jsondan yadaki basqa meselen azure cloudan ceke bilerik.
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
        //ilk once rollar teyin olunur initializedbcontextden evvel daha sonra ise 

    }
}
