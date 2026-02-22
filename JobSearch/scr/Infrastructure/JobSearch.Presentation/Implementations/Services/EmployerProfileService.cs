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
    internal class EmployerProfileService:IEmployerProfileService
    {
        private readonly IEmployerRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly IWebHostEnvironment _env;

        public EmployerProfileService(
            IEmployerRepository repository,
            IMapper mapper,
            ICityRepository cityRepository,
            IWebHostEnvironment env)
        {
            _repository = repository;
           _mapper = mapper;
           _cityRepository = cityRepository;
           _env = env;
        }

        public async Task<GetEmployerProfileDto> GetProfileAsync(long id)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: ["City.Country",nameof(EmployerUser.AppUser)]);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetEmployerProfileDto>(user);
        }

        public async Task UpdateProfileAsync(long id,PutEmployerProfileDto userDto)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [nameof(EmployerUser.AppUser)]);
            if (user is null)
                throw new Exception("User not found");

            if(user.AppUser.IsBlocked == true)
            {
                throw new Exception("Account has been blocked");    
            }

            if(!await _cityRepository.AnyAsync(c => c.Id == userDto.CityId))
            {
                throw new Exception("City not found");
            }

            _repository.Update(_mapper.Map(userDto, user));
            await _repository.SaveChangesAsync();
        }

        public async Task UploadImageAsync(long id, UploadImageDto imageDto)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [nameof(EmployerUser.AppUser)]);
            if (user is null)
                throw new Exception("User not found");

            if (imageDto.image is null)
                throw new Exception("Image is required");

            if (!imageDto.image.FileValidateType("image/"))
                throw new Exception("File type is invalid");

            if (!imageDto.image.FileValidateSize(3, FileSize.MB))
                throw new Exception("File size is invalid");

            if (user.AppUser.Profile != "avatar2.png")
            {
                user.AppUser.Profile.DeleteFile(_env.WebRootPath, "assets", "images", "profile");
            }

            user.AppUser.Profile = await imageDto.image.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
            _repository.Update(user);
            await _repository.SaveChangesAsync();
        }


    }
}
