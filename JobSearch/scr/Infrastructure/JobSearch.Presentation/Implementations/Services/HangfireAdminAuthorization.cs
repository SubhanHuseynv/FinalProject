using Hangfire.Annotations;
using Hangfire.Dashboard;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class HangfireAdminAuthorization : IDashboardAuthorizationFilter
    {
        public bool Authorize([NotNull] DashboardContext context)
        {
            var httpContext = context.GetHttpContext();

            
            var user = httpContext.User;


            if (!user.Identity.IsAuthenticated)
                return false;
         

            return user.IsInRole(nameof(Roles.Admin));
        }
    }
}   
