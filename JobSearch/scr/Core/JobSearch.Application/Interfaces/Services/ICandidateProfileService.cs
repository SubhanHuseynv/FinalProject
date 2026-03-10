using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.CandidateProfile;
using Microsoft.AspNetCore.Http;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICandidateProfileService
    {
        Task<GetCandidateProfileDto> GetProfileAsync(long id);
        Task UpdateProfileAsync(long id, PutCandidateProfileDto userDto);
        Task UploadImageAsync(long id, UploadImageDto imageDto);
        Task DeleteImageAsync(long id, string ImageName);
    }
}
