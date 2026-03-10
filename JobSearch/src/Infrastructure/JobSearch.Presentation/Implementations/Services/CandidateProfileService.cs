using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.CandidateProfile;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateProfileService : ICandidateProfileService
    {
        private readonly ICandidateRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly ISkillRepository _skillRepository;
        private readonly UserManager<AppUser> _userManager;
        private readonly ICloudinaryFileService _fileService;

        public CandidateProfileService(
            ICandidateRepository repository,
            IMapper mapper,
            ICityRepository cityRepository,
            ISkillRepository skillRepository,
            UserManager<AppUser> userManager,
            ICloudinaryFileService fileService)
        {
            _repository = repository;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _skillRepository = skillRepository;
            _userManager = userManager;
            _fileService = fileService;
        }
        public async Task<GetCandidateProfileDto> GetProfileAsync(long id)
        {
            CandidateUser user = await _repository.GetByIdAsync(id,
                includes: [nameof(CandidateUser.City), "City.Country", nameof(CandidateUser.AppUser), nameof(CandidateUser.Resume), "CandidateSkills.Skill"]);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetCandidateProfileDto>(user);
        }

        public async Task UpdateProfileAsync(long id, PutCandidateProfileDto userDto)
        {

            if (userDto.Gender.HasValue && !Enum.IsDefined(typeof(Gender), userDto.Gender.Value))
                throw new Exception("Gender not found");

            CandidateUser user = await _repository.GetByIdAsync(id,
               includes: [nameof(CandidateUser.Resume), nameof(CandidateUser.AppUser), "CandidateSkills.Skill"]);
            if (user is null)
                throw new Exception("User not found");

            if (user.AppUser.IsBlocked == true)
            {
                throw new Exception("Account has been blocked");
            }

            if (userDto.CityId.HasValue && userDto.CityId.Value > 0 &&
                !await _cityRepository.AnyAsync(c => c.Id == userDto.CityId.Value))
            {
                throw new Exception("City not found");
            }

            if (userDto.SkillIds is not null)
            {
                var requestedSkillIds = userDto.SkillIds.Where(s => s > 0).Distinct().ToList();
                var skills = await _skillRepository.GetAllAsync(filters: [s => requestedSkillIds.Contains(s.Id)]);
                if (skills.Count != requestedSkillIds.Count)
                    throw new Exception("Skills not found");

                user.CandidateSkills = requestedSkillIds
                    .Select(skillId => new CandidateSkill { CandidateUserId = user.Id, SkillId = skillId })
                    .ToList();
            }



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

            CandidateUser candidate = await _repository.GetByIdAsync(id, includes: [nameof(CandidateUser.AppUser)]);
            if (candidate is null) throw new Exception("User not found");

            if (candidate.AppUser.Profile != "avatar2.png" && !string.IsNullOrWhiteSpace(candidate.AppUser.PublicId) && candidate.AppUser.PublicId is not null)
                await _fileService.DeleteImageAsync(candidate.AppUser.PublicId);

            var uploadImage = await _fileService.AddImageAsync(imageDto.image);
            candidate.AppUser.PublicId = uploadImage.PublicId;
            candidate.AppUser.SecureUrl = uploadImage.SecureUrl;
            candidate.AppUser.Profile = uploadImage.FileName;

            _repository.Update(candidate);
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteImageAsync(long id, string ImageName)
        {
            CandidateUser user = await _repository.GetByIdAsync(id, includes: [nameof(CandidateUser.AppUser)]);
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
