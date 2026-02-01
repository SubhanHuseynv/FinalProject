using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Domain.Entities
{
    public class AppUser:IdentityUser
    {
        public string? Profile  { get; set; }
        public string? Bio { get; set; }
        public ICollection<string>? Links { get; set; }
        public CandidateUser? Candidate { get; set; }
        public EmployerUser? Employer { get; set; }

    }
}
