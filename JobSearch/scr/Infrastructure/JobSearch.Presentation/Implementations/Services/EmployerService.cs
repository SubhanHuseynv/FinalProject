using AutoMapper;
using JobSearch.Application.DTOs.Employer;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class EmployerService:IEmployerService
    {
        private readonly IEmployerRepository _repository;
        private readonly IMapper _mapper;

        public EmployerService(IEmployerRepository repository,
            IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
        }

        public async Task<IReadOnlyList<GetEmployerItemDto>> GetAllAsync(int page,int take)
        {
            IReadOnlyList<EmployerUser> users = await _repository.GetAllAsync(
                page:page,
                take:take,
                includes: [
                "City.Country",
                nameof(EmployerUser.Jobs),
                nameof(EmployerUser.AppUser)
                ]);
            return _mapper.Map<IReadOnlyList<GetEmployerItemDto>>(users);
        }

        public async Task<GetEmployerDto> GetByIdAsync(long id)
        {
            EmployerUser user = await _repository.GetByIdAsync(id, includes: [
                nameof(EmployerUser.Jobs),nameof(EmployerUser.AppUser),"City.Country"
                ]);
            if (user is null)
                throw new Exception("User not found");

            return _mapper.Map<GetEmployerDto>(user);
        }
    }
}
