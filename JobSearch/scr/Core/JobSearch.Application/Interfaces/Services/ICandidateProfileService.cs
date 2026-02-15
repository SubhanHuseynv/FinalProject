using JobSearch.Application.DTOs.CandidateProfile;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICandidateProfileService
    {
        Task<GetCandidateProfileDto> GetProfileAsync(long id);
        Task UpdateProfileAsync(long id, PutCandidateProfileDto userDto);
    }
}
