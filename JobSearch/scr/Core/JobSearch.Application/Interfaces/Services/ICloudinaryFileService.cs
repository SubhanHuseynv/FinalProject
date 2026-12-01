using JobSearch.Application.DTOs.Files;
using Microsoft.AspNetCore.Http;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICloudinaryFileService
    {
        Task<CloudinaryFileDto> AddImageAsync(IFormFile file);
        Task DeleteImageAsync(string PublicId);
    }
}
