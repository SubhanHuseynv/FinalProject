using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Token;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IAccountService
    {
        Task CandidateRegisterAsync(CandidateRegisterDto userDto);
        Task EmployerRegisterAsync(EmployerRegisterDto userDto);
        Task<TokenResponsesDto> LoginAsync(LoginDto userDto);
        Task<TokenResponsesDto> LoginByRefresh(string refresh);
    }
}
