using JobSearch.Application.DTOs.AppUser;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IAccountService
    {
        Task RegisterAsync(RegisterDto userDto);
         Task<string> LoginAsync(LoginDto userDto);
    }
}
