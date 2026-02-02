using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class AccountService:IAccountService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;

        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository)
        {
            _userManager = userManager;
           _mapper = mapper;
            _cityRepository = cityRepository;
        }
        public async Task RegisterAsync(RegisterDto userDto)
        {
            if(userDto.GetEmployer is null && userDto.GetCandidate is null)
            {
                throw new Exception("Your rol not found");
            }

            if(userDto.GetEmployer is not null && userDto.GetCandidate is not null)
            {
                throw new Exception("You must choose one of them");
            }

            if(userDto.GetEmployer is not null)
            {
                if (!await _cityRepository.AnyAsync(c => c.Id == userDto.GetEmployer.CityId))
                    throw new Exception("This city not found");
            }

            

            IdentityResult result = await _userManager.CreateAsync(_mapper.Map<AppUser>(userDto), userDto.Password);
            if (!result.Succeeded)
            {
                StringBuilder sb=new StringBuilder();
                foreach(var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }

        }
    }
}
