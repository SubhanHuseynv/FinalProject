using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using JobSearch.Application.DTOs.Files;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Infrastructure.Options;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Options;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Infrastructure.Implementations.Services
{
    internal class AzureFileService : IAzureFileService
    {
        public static string _connectionString;
        public AzureFileService(IOptions<AzureBlobStorage> options)
        {
            _connectionString = options.Value.ConnectionString;
        }   

        public async Task<AzureFileDto> AddFileAsync(IFormFile file,string Container)
        {
            BlobServiceClient serviceClient = new BlobServiceClient(_connectionString);
            var blobContainer = serviceClient.GetBlobContainerClient(Container);

            string FileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var blobClient = blobContainer.GetBlobClient(FileName);

            using (var stream = file.OpenReadStream()){
                await blobClient.UploadAsync(stream,new BlobUploadOptions
                {
                    HttpHeaders = new BlobHttpHeaders { ContentType = file.ContentType }
                });
            }
            
            return new AzureFileDto(FileName, blobClient.Uri.ToString());
        }

        public async Task DeleteFileAsync(string blobName, string Container)
        {
            var serviceClient = new BlobServiceClient(_connectionString);
            var blobContainer = serviceClient.GetBlobContainerClient(Container);

            var blobClient = blobContainer.GetBlobClient(blobName);
            await blobClient.DeleteIfExistsAsync();
        }
    }
}
