using AutoMapper;
using Azure.Core;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Email;
using JobSearch.Application.DTOs.Password;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Domain.Enums;
using JobSearch.Persistence.Utilities.Enums;
using JobSearch.Persistence.Utilities.Extensions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using System.Text;


//Burada ise yalniz login ve register emeliyyatlari icra olunur
namespace JobSearch.Persistence.Implementations.Services
{
    internal class AccountService : IAccountService
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IMapper _mapper;
        private readonly ICityRepository _cityRepository;
        private readonly ICandidateRepository _candidateRepository;
        private readonly IEmployerRepository _employerRepository;
        private readonly IResumeRepository _resumeRepository;
        private readonly ITokenService _tokenService;
        private readonly IEmailService _emailService;
        private readonly IWebHostEnvironment _env;
        private readonly IHttpContextAccessor _httpContext;

        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository,
            ICandidateRepository candidateRepository,
            IEmployerRepository employerRepository,
            IResumeRepository resumeRepository,
            ITokenService tokenService,
            IEmailService emailService,
            IWebHostEnvironment env,
            IHttpContextAccessor httpContext
            )
        {
            _userManager = userManager;
            _mapper = mapper;
            _cityRepository = cityRepository;
            _candidateRepository = candidateRepository;
            _employerRepository = employerRepository;
            _resumeRepository = resumeRepository;
            _tokenService = tokenService;
            _emailService = emailService;
            _env = env;
            _httpContext = httpContext;
        }

        public async Task CandidateRegisterAsync(CandidateRegisterDto userDto)
        {
            if (userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                    throw new Exception("File type is invalid");

                if (!userDto.Profile.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            AppUser user = new AppUser
            {
                Name = userDto.Name,
                Surname = userDto.Surname,
                UserName = userDto.Username,
                Email = userDto.Email,
                Bio = userDto.Bio
            };
           
            IdentityResult result = await _userManager.CreateAsync(user, userDto.Password);
            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach (var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }

            if (userDto.Profile is not null)
            {
                user.Profile = await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
                await _userManager.UpdateAsync(user);
            }

            CandidateUser candidate = new CandidateUser
            {
                AppUserId = user.Id,
                Headline = userDto.Headline,
                CreatedBy = userDto.Name
            };
            _candidateRepository.Create(candidate);
            await _candidateRepository.SaveChangesAsync();

            MyResume resume = new MyResume
            {
                CandidateId = candidate.Id,
                Email = candidate.AppUser.Email
            };
            _resumeRepository.Create(resume);
            await _resumeRepository.SaveChangesAsync();

            await _userManager.AddToRoleAsync(user, nameof(Roles.Candidate));

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var request = _httpContext.HttpContext.Request;
            var link = $"{request.Scheme}://{request.Host}/api/Auth/ConfirmEmail" +
           $"?userId={user.Id}" +
           $"&token={token.ToString()}";

            await _emailService.SendEmailAsync(user.Email, "Email Confirmation", link);

        }

        public async Task EmployerRegisterAsync(EmployerRegisterDto userDto)
        {
            if(userDto.Profile is not null)
            {
                if (!userDto.Profile.FileValidateType("image/"))
                    throw new Exception("File type is invalid");

                if (!userDto.Profile.FileValidateSize(3, FileSize.MB))
                    throw new Exception("File size is invalid");
            }

            if (!await _cityRepository.AnyAsync(c => c.Id == userDto.CityId))
                throw new Exception("City not found");

            AppUser user = new AppUser
            {
                Name = userDto.Name,
                UserName = userDto.Username,
                Email = userDto.Email,
                Bio = userDto.Bio
            };

            IdentityResult result = await _userManager.CreateAsync(user, userDto.Password);
            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach (var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }

            if(userDto.Profile is not null)
            {
                user.Profile = await userDto.Profile.CreateFileAsync(_env.WebRootPath, "assets", "images", "profile");
                await _userManager.UpdateAsync(user);
            }

            EmployerUser employer = new EmployerUser
            {
                AppUserId = user.Id,
                CityId = userDto.CityId,
                About = userDto.Bio,
                CreatedBy = userDto.Name
            };
            _employerRepository.Create(employer);
            await _employerRepository.SaveChangesAsync();

            await _userManager.AddToRoleAsync(user, nameof(Roles.Employer));

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var request = _httpContext.HttpContext.Request;
            var link = $"{request.Scheme}://{request.Host}/api/Auth/ConfirmEmail" +
           $"?userId={user.Id}" +
           $"&token={token.ToString()}";

            await _emailService.SendEmailAsync(user.Email, "Email Confirmation", link);

        }

        public async Task ConfirmEmailAsync(EmailConfirmationDto confirmationDto)
        {
            var user = await _userManager.FindByIdAsync(confirmationDto.userId);
            if (user is null)
                throw new Exception("User not found");

            if (user.EmailConfirmed)
                return; 

            var result = await _userManager.ConfirmEmailAsync(user, confirmationDto.token);

            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach(var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }
        }

        public async Task ResendConfirmationEmailAsync(ResendEmailConfirmationDto confirmationDto)
        {
            var user = await _userManager.FindByEmailAsync(confirmationDto.email);
            if (user is null || user.EmailConfirmed)
                return;

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);

            var request = _httpContext.HttpContext.Request;
            var link = $"{request.Scheme}://{request.Host}/api/Auth/ConfirmEmail" +
           $"?userId={user.Id}" +
           $"&token={token.ToString()}";

            await _emailService.SendEmailAsync(user.Email, "Confirm your email", link);
        }


        public async Task ForgotPasswordAsync(ForgotPasswordDto passwordDto)
        {
            AppUser user = await _userManager.FindByEmailAsync(passwordDto.Email);
            if (user is null)
                throw new Exception("User not found");

            if (!user.EmailConfirmed)
            {
                throw new Exception("Your email not confirmed");
            }

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);

            var request = _httpContext.HttpContext.Request;
            var link = $"{request.Scheme}://{request.Host}/api/Auth/ResetPassword" +
           $"?email={user.Email}" +
           $"&token={token.ToString()}";

            await _emailService.SendEmailAsync(user.Email, "Reset Password", link);

        }

        public async Task ResetPassword(ResetPasswordDto passwordDto)
        {
            AppUser user = await _userManager.FindByEmailAsync(passwordDto.email);
            if (user is null)
                throw new Exception("User not found");

            var result = await _userManager.ResetPasswordAsync(user, passwordDto.token, passwordDto.NewPassword);
            if (!result.Succeeded)
            {
                StringBuilder sb = new StringBuilder();
                foreach(var error in result.Errors)
                {
                    sb.Append(error.Description);
                }
                throw new Exception(sb.ToString());
            }

        }


        public async Task<TokenResponsesDto> LoginAsync(LoginDto userDto)
        {
            AppUser? user = await _userManager.FindByNameAsync(userDto.UsernameOrEmail)
                ?? await _userManager.FindByEmailAsync(userDto.UsernameOrEmail);
            if (user is null)
                throw new Exception("Username, Email Or Password is invalid");

            if (await _userManager.IsLockedOutAsync(user))
            {
                throw new Exception("Your account has been blocked");
            }

            if (!user.EmailConfirmed)
            {
                throw new Exception("Your email not confirmed");
            }

            bool result = await _userManager.CheckPasswordAsync(user, userDto.Password);
            if (!result)
            {
                await _userManager.AccessFailedAsync(user);
                throw new Exception("Username, Email Or Password is invalid");
            }

            var roles = await _userManager.GetRolesAsync(user);

            user.LockoutEnd = null;
            TokenResponsesDto tokenResponses = await _createTokenResponse(user);

            return tokenResponses;
        }

        public async Task<TokenResponsesDto> LoginByRefresh(string refresh)
        {
            AppUser user = await _userManager.Users.FirstOrDefaultAsync(u => u.RefreshToken == refresh);
            if (user is null)
                throw new Exception("Not found");

            if (user.RefreshTokenExpiredAt < DateTimeOffset.UtcNow)
                throw new Exception("Expired Token Exception");

            TokenResponsesDto tokenResponses =await _createTokenResponse(user);

            return tokenResponses;
        }

        public async Task LogoutAsync(LogoutDto logoutDto)
        {
            var user = await _userManager.Users.FirstOrDefaultAsync(u => u.RefreshToken == logoutDto.RefreshToken);
            if (user is null)
                return;

            user.RefreshToken = null;
            user.RefreshTokenExpiredAt = null;

            await _userManager.UpdateAsync(user);
        }



        private async Task<TokenResponsesDto> _createTokenResponse(AppUser user)
        {
            TokenResponsesDto tokenResponses = _tokenService.CreateAccessToken(
                            user,await _userManager.GetRolesAsync(user), 15);
            user.RefreshToken = tokenResponses.RefreshToken;
            user.RefreshTokenExpiredAt = tokenResponses.RefreshExpireTime;
            await _userManager.UpdateAsync(user);
            return tokenResponses;
        }

     
    }
}
