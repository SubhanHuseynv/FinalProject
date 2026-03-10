using CloudinaryDotNet;
using CloudinaryDotNet.Actions;
using JobSearch.Application.DTOs.Files;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Infrastructure.Options;
using JobSearch.Infrastructure.Utilities.Enums;
using JobSearch.Infrastructure.Utilities.Extensions;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Infrastructure.Implementations.Services
{
    internal class CloudinaryFileService : ICloudinaryFileService
    {
        public readonly Cloudinary _cloudinary;

        public CloudinaryFileService(IOptions<CloudinarySettings> cloudinarySettings)
        {
            Account account = new Account(
                cloudinarySettings.Value.Name,
                 cloudinarySettings.Value.Key,
                cloudinarySettings.Value.Secret
                );
            _cloudinary = new Cloudinary(account);
        }
        public async Task<CloudinaryFileDto> AddImageAsync(IFormFile file)
        {
            string FileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);

            ImageUploadResult result = new ImageUploadResult();

            using (var stream = file.OpenReadStream())
            {
                ImageUploadParams uploadParams = new ImageUploadParams()
                {
                    File = new FileDescription(FileName, stream)

                };
                result = await _cloudinary.UploadAsync(uploadParams);
            }

            return new CloudinaryFileDto(result.PublicId, result.SecureUrl.ToString(), FileName);
        }

        public async Task DeleteImageAsync(string PublicId)
        {
            DeletionParams deletion = new DeletionParams(PublicId);
            
           await _cloudinary.DestroyAsync(deletion);
        }
    }
}
