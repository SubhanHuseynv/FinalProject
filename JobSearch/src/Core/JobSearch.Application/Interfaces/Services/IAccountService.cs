using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Email;
using JobSearch.Application.DTOs.Password;
using JobSearch.Application.DTOs.Token;
using JobSearch.Domain.Entities;
using Microsoft.AspNetCore.Identity;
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
        Task ConfirmEmailAsync(EmailConfirmationDto confirmationDto);
        Task<TokenResponsesDto> LoginAsync(LoginDto userDto);
        Task LogoutAsync(LogoutDto logoutDto);
        Task<TokenResponsesDto> LoginByRefresh(string refresh);
        Task ForgotPasswordAsync(ForgotPasswordDto passwordDto);
        Task ResetPassword(ResetPasswordDto passwordDto);
        Task ResendConfirmationEmailAsync(ResendEmailConfirmationDto confirmationDto);
    }
}
