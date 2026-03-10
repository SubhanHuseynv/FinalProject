using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.EmployerProfile;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class EmployerProfileService : IEmployerProfileService
    {
        private readonly IEmployerRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly ICloudinaryFileService _fileService;

        public EmployerProfileService(
            IEmployerRepository repository,
            IMapper mapper,
            ICityRepository cityRepository,
            ICloudinaryFileService fileService)
        {
            _repository = repository;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _fileService = fileService;
        }

        public async Task<GetEmployerProfileDto> GetProfileAsync(long id)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: ["City.Country", nameof(EmployerUser.AppUser)]);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetEmployerProfileDto>(user);
        }

        public async Task UpdateProfileAsync(long id, PutEmployerProfileDto userDto)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [nameof(EmployerUser.AppUser)]);
            if (user is null) throw new Exception("User not found");

            if (user.AppUser.IsBlocked == true) throw new Exception("Account has been blocked");

            if (!await _cityRepository.AnyAsync(c => c.Id == userDto.CityId))
                throw new Exception("City not found");

            _repository.Update(_mapper.Map(userDto, user));
            await _repository.SaveChangesAsync();
        }

        public async Task UploadImageAsync(long id, UploadImageDto imageDto)
        {
            if (!imageDto.image.FileValidateType("image/"))
                throw new Exception("File type is invalid");

            if (!imageDto.image.FileValidateSize(3, FileSize.MB))
                throw new Exception("File size is invalid");

            if (imageDto.image is null) throw new Exception("Image is required");

            EmployerUser user = await _repository.GetByIdAsync(id, includes: [nameof(EmployerUser.AppUser)]);
            if (user is null) throw new Exception("User not found");

            if (user.AppUser.Profile != "avatar2.png" && user.AppUser.PublicId is not null && !string.IsNullOrEmpty(user.AppUser.PublicId))
                await _fileService.DeleteImageAsync(user.AppUser.PublicId);

            var uploadImage = await _fileService.AddImageAsync(imageDto.image);
            user.AppUser.PublicId = uploadImage.PublicId;
            user.AppUser.SecureUrl = uploadImage.SecureUrl;
            user.AppUser.Profile = uploadImage.FileName;

            _repository.Update(user);
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteImageAsync(long id, string ImageName)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [nameof(EmployerUser.AppUser)]);
            if (user is null) throw new Exception("User not found");

            if (user.AppUser.Profile != "avatar2.png" && user.AppUser.Profile == ImageName)
            {
                await _fileService.DeleteImageAsync(user.AppUser.PublicId);
                user.AppUser.PublicId = "avatar2_ezokxr";
                user.AppUser.Profile = "avatar2.png";
                user.AppUser.SecureUrl = "https://res.cloudinary.com/dbdrhqqkr/image/upload/v1772914662/avatar2_ezokxr.png";

                _repository.Update(user);
                await _repository.SaveChangesAsync();
            }
        }

    }
}
