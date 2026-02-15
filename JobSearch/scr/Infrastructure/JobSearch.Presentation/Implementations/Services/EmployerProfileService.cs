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

        public EmployerProfileService(
            IEmployerRepository repository,
            IMapper mapper)
        {
            _repository = repository;
           _mapper = mapper;
        }

        public async Task<GetEmployerProfileDto> GetProfileAsync(long id)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: ["City.Country",nameof(EmployerUser.AppUser)]);

            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetEmployerProfileDto>(user);
        }
    }
}
