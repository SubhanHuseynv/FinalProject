using AutoMapper;
using JobSearch.Application.DTOs.Admin;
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
    internal class UserManager:IUserManager
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;

        public UserManager(UserManager<AppUser> userManager,IMapper mapper)
        {
           _userManager = userManager;
            _mapper = mapper;
        }
        public async Task<IReadOnlyList<GetUserItemDto>> GetAllUsers()
        {
           IReadOnlyList<AppUser> users =  await _userManager.Users.ToListAsync();
             IReadOnlyList<GetUserItemDto> userItemDto = _userManager.Users.Select(u => new GetUserItemDto(
                  Name: u.Candidate.Name != null ? u.Candidate.Name : u.Employer.Name,
                  Surname: u.Candidate.Surname != null ? u.Candidate.Surname : null,
                  Profile: u.Profile,
                  Email: u.Email,
                Username : u.UserName
            )).ToList();
            return _mapper.Map<IReadOnlyList<GetUserItemDto>>(users);
        }
    }
}
