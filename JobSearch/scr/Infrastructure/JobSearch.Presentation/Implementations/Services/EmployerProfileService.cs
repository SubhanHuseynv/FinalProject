using AutoMapper;
using JobSearch.Application.DTOs.EmployerProfile;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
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

        public EmployerProfileService(
            IEmployerRepository repository,
            IMapper mapper,
            ICityRepository cityRepository)
        {
            _repository = repository;
           _mapper = mapper;
           _cityRepository = cityRepository;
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
    }
}
