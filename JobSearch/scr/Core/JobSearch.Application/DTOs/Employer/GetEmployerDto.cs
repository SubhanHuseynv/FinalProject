

using JobSearch.Application.DTOs.Job;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployerDto
    (
        string Name,
        string Profile,
        string Email,
        DateTime CreatedAt,
        string Link,
        

        string CityName,
        string CountryName,
        string Address,
        string MapAddress,
        int CompanySize,
        string About,

        ICollection<Job.GetJobInEmployerDto> Jobs,
        IEnumerable<string> Links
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