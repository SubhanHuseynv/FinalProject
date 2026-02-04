using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Contexts
{
    internal class AppDbContextInitializer
    {
        private readonly RoleManager<IdentityRole> _roleManager;

        //burda biz ilk olan yeni bele migration tipli kodlari yazirriq
        /*Meselen ilk daxil olunan zaman admin - i yaratsin elbetteki bunun ucun bize rolemanager 
         * lazim olacaq ve birde uygun usere role teyin etmek ucun usermanager ilk once uygun rollar 
         * yaradilir daha sonra yo, ilk once db ya migration atilir daha sonra ise uygun rollar yaradilir
         * ve admin onlara elave edilir.
         *  
         */
        public AppDbContextInitializer(RoleManager<IdentityRole> roleManager)
        {
         _roleManager = roleManager;
        }

        public async Task InitializeAdmin()
        {
            AppUser user = new()
            {
                UserName = "admin",
                Email="admin123@gmail.com",
                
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
        //ilk once rollar teyin olunur initializedbcontextden evvel daha sonra ise 

    }
}
