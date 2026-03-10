

using JobSearch.Application.DTOs.Job;

namespace JobSearch.Application.DTOs.Employer
{
    public record GetEmployerDto
    (
        string Name,
        string SecureUrl,
        string Email,
        DateTime CreatedAt,
        string Link,
        

        string CityName,
        string CountryName,
        string Address,
        string MapAddress,
        int CompanySize,
        int JobCount,
        IEnumerable<string> Categories,
        string About,

        ICollection<GetJobInEmployerDto> Jobs,
        IEnumerable<string> Links
        );
}
