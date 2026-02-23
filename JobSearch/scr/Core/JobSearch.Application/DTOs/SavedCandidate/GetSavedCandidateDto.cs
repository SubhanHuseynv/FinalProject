namespace JobSearch.Application.DTOs.SavedCandidate
{
    public record GetSavedCandidateDto(
        long CandidateId,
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
