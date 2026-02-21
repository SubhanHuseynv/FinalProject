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
        public string? Profile { get; set; } = "avatar2.png";
        public string? Bio { get; set; }
        public List<string>? Links { get; set; }
        public string Name { get; set; }
        public string? Surname { get; set; }
        public CandidateUser? Candidate { get; set; }
        public EmployerUser? Employer { get; set; }
        public bool IsBlocked { get; set; } = false;

        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiredAt { get; set; }

    }
}
