using AutoMapper;
using JobSearch.Application.DTOs.AppUser;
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

        public AccountService(UserManager<AppUser> userManager,IMapper mapper)
        {
            _userManager = userManager;
           _mapper = mapper;
        }
        public async Task RegisterAsync(RegisterDto userDto)
        {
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
