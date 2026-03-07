namespace JobSearch.Application.DTOs.CandidateProfile
{
    public record GetCandidateProfileDto
    (
        string Name,
        string Surname,
        string SecureUrl,
        string Bio,
        IEnumerable<string> Links,
        bool IsBlocked,

        string Headline,
        bool IsShown,
        int MinExpectedSalary,
        int MaxExpectedSalary,
        int Age,
        string Gender,
        long? ResumeId,
        long? CityId,
        string CityName,
        string CountryName,
        ICollection<GetSkillInCandidateProfileDto> Skills
        );
}
