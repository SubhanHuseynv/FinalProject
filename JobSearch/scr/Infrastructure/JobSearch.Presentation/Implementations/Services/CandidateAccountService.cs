using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateAccountService
    {
        private readonly UserManager<AppUser> _userManager;

        public CandidateAccountService(UserManager<AppUser> userManager)
        {
            _userManager = userManager;
        }

        //public async Task
    }
}
