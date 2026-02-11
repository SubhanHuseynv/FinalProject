using JobSearch.Application.DTOs.Admin;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IUserManager
    {
        Task<IReadOnlyList<GetUserItemDto>> GetAllUsersAsync(int page = 0,int take = 0);
        Task<GetUserDto> GetByIdAsync(string id);
        Task UpdateAsync(string id, PutUserDto userDto);


    }
}
