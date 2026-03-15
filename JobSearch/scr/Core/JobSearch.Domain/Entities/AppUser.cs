using JobSearch.Domain.Entities.BlogPage;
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
        public string PublicId { get; set; } = "avatar2_ezokxr";
        public string Profile { get; set; } = "avatar2.png";
        public string SecureUrl { get; set; } = "https://res.cloudinary.com/dbdrhqqkr/image/upload/v1772914662/avatar2_ezokxr.png";
        //Bunu yoxlayarsan beleki, burada nullable oldugda ve ya olmadigda uygun deyeri gosterirmi ?
        public string? Bio { get; set; }
        public List<string>? Links { get; set; }
        public string Name { get; set; }
        public string? Surname { get; set; }
        public CandidateUser? Candidate { get; set; }
        public EmployerUser? Employer { get; set; }
        public bool IsBlocked { get; set; } = false;

        public string? RefreshToken { get; set; }
        public DateTime? RefreshTokenExpiredAt { get; set; }

        public ICollection<Comment> Comments { get; set; }
    }
}
