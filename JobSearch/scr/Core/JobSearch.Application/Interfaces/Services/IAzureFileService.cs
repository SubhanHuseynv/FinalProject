using JobSearch.Application.DTOs.Files;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IAzureFileService
    {
        Task<AzureFileDto> AddFileAsync(IFormFile file, string Container);
        Task DeleteFileAsync(string blobName, string Container);
    }
}
