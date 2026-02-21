using AutoMapper;
using JobSearch.Application.DTOs.CandidateProfile;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Identity;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class CandidateProfileService:ICandidateProfileService
    {
        private readonly ICandidateRepository _repository;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly ISkillRepository _skillRepository;
        private readonly UserManager<AppUser> _userManager;

        public CandidateProfileService(
            ICandidateRepository repository,
            IMapper mapper,
            ICityRepository cityRepository,
            ISkillRepository skillRepository,
            UserManager<AppUser> userManager)
        {
            _repository = repository;
            _mapper = mapper;
          _cityRepository = cityRepository;
            _skillRepository = skillRepository;
            _userManager = userManager;
        }
        public async Task<GetCandidateProfileDto> GetProfileAsync(long id)
        {
            CandidateUser user = await _repository.GetByIdAsync(id, 
                includes: [nameof(CandidateUser.City),"City.Country", nameof(CandidateUser.AppUser),"CandidateSkills.Skill"]);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetCandidateProfileDto>(user);
        }

        public async Task UpdateProfileAsync(long id,PutCandidateProfileDto userDto)
        {

            if (!Enum.IsDefined(typeof(Gender), userDto.Gender))
                throw new Exception("Gender not found");

            CandidateUser user = await _repository.GetByIdAsync(id,
                includes: [nameof(CandidateUser.AppUser), "CandidateSkills.Skill"]);

            if (user is null)
                throw new Exception("User not found");

            if (user.AppUser.IsBlocked == true)
            {
                throw new Exception("Account has been blocked");
            }

            if(!await _cityRepository.AnyAsync(c => c.Id == userDto.CityId))
            {
                throw new Exception("City not found");
            }

            var skills = await _skillRepository.GetAllAsync(filters: [s=>userDto.SkillIds.Contains(s.Id)]);
            if (skills.Count != userDto.SkillIds.Count)
            {
                throw new Exception("Skills not found");
            }

            
            _repository.Update(_mapper.Map(userDto, user));
            await _repository.SaveChangesAsync();
        }

 
    }
}
