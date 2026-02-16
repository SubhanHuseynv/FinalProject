using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.DTOs.EmployerProfile
{
    public record GetEmployerProfileDto
    (
        string Name,
        string Profile,
        string Bio,
        IEnumerable<string> Links,
        bool IsBlocked,

        string About,
        int CompanySize,
        string Address,
        string MapAddress,  
        string CityName,
        string CountryName

        );
}
//public string About { get; set; }
//public int CompanySize { get; set; }
//public string? Address { get; set; }
//public string? MapAddress { get; set; }

////relations
//public long CityId { get; set; }
//public City City { get; set; }
//public ICollection<Job> Jobs { get; set; }
//public ICollection<EmployerCandidate> EmployerCandidate { get; set; }

//public AppUser AppUser { get; set; }
//public string? AppUserId { get; set; }

//public ICollection<Blog> Blogs { get; set; }

//c string? Profile  { get; set; }
//        public string? Bio { get; set; }
//public List<string>? Links { get; set; }
//public string Name { get; set; }
//public string? Surname { get; set; }
//public CandidateUser? Candidate { get; set; }
//public EmployerUser? Employer { get; set; }
//public bool IsBlocked { get; set; } = false;
