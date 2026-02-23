namespace JobSearch.Application.DTOs.JobApplication
{
    public record GetEmployerAppliedCandidateDto(
        long CandidateId,
        long JobId,
        string JobName,
        string Name,
        string Surname,
        string Profile,
        string Headline,
        int? MinExpectedSalary,
        int? MaxExpectedSalary,
        string CityName,
        string CountryName
    );
}
