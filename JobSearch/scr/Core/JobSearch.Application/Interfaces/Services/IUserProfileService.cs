using JobSearch.Application.DTOs.UserProfile;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IUserProfileService
    {
        Task<GetUserProfileDto> GetUserProfileDto(string id);
        Task PutUserAsync(string id, PutUserProfileDto userDto);
        Task DeleteUserAsync(DeleteUserProfileDto profileDto);
    }
}
