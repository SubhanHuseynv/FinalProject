using JobSearch.Application.DTOs.Files;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICloudinaryFileService
    {
        Task<CloudinaryFileDto> AddImageAsync(IFormFile file);
        Task DeleteImageAsync(string PublicId);
    }
}
