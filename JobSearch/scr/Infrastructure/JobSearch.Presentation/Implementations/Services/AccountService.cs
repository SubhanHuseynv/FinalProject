using AutoMapper;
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
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using System.Text;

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
        private readonly ICloudinaryFileService _fileService;
        private readonly IHttpContextAccessor _httpContext;
        private readonly IConfiguration _configuration;
        
        private const int AccessTokenMinutes = 60;
        private const int RefreshTokenDays = 7;


        public AccountService(
            UserManager<AppUser> userManager,
            IMapper mapper,
            ICityRepository cityRepository,
            ICandidateRepository candidateRepository,
            IEmployerRepository employerRepository,
            IResumeRepository resumeRepository,
            ITokenService tokenService,
            IEmailService emailService,
            ICloudinaryFileService fileService,
            IHttpContextAccessor httpContext,
            IConfiguration configuration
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
            _fileService = fileService;
            _httpContext = httpContext;
            _configuration = configuration;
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
           

            // Şəkli istifadəçi yaradılmazdan ƏVVƏL yüklə: yükləmə alınmasa, yarımçıq hesab qalmasın.
            if (userDto.Profile is not null)
            {
                var uploadImage = await _fileService.AddImageAsync(userDto.Profile);
                user.Profile = uploadImage.FileName;
                user.SecureUrl = uploadImage.SecureUrl;
                user.PublicId = uploadImage.PublicId;
            }

            await RemoveAbandonedRegistrationAsync(userDto.Email, userDto.Username);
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
                Email = user.Email
            };
            _resumeRepository.Create(resume);
            await _resumeRepository.SaveChangesAsync();

            await _userManager.AddToRoleAsync(user, nameof(Roles.Candidate));

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var request = _httpContext.HttpContext.Request;
            var link = BuildEmailConfirmationLink(user.Id, token, request);

            try
            {
                await _emailService.SendEmailAsync(user.Email, "Email Confirmation", link);
            }
            catch (Exception ex)
            {
                throw new Exception($"Account was created, but the confirmation email could not be sent ({ex.Message}). Please use 'resend confirmation email' later.", ex);
            }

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


            // Şəkli istifadəçi yaradılmazdan ƏVVƏL yüklə: yükləmə alınmasa, yarımçıq hesab qalmasın.
            if (userDto.Profile is not null)
            {
                var uploadImage = await _fileService.AddImageAsync(userDto.Profile);
                user.Profile = uploadImage.FileName;
                user.SecureUrl = uploadImage.SecureUrl;
                user.PublicId = uploadImage.PublicId;
            }

            await RemoveAbandonedRegistrationAsync(userDto.Email, userDto.Username);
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


            EmployerUser employer = new EmployerUser
            {
                AppUserId = user.Id,
                CityId = userDto.CityId,
                About = userDto.Bio,
                CreatedBy = userDto.Name,
                CompanySize =userDto.EmployeeSize
            };
            _employerRepository.Create(employer);
            await _employerRepository.SaveChangesAsync();

            await _userManager.AddToRoleAsync(user, nameof(Roles.Employer));

            var token = await _userManager.GenerateEmailConfirmationTokenAsync(user);
            var request = _httpContext.HttpContext.Request;
            var link = BuildEmailConfirmationLink(user.Id, token, request);

            try
            {
                await _emailService.SendEmailAsync(user.Email, "Email Confirmation", link);
            }
            catch (Exception ex)
            {
                throw new Exception($"Account was created, but the confirmation email could not be sent ({ex.Message}). Please use 'resend confirmation email' later.", ex);
            }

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
            var link = BuildEmailConfirmationLink(user.Id, token, request);

            await _emailService.SendEmailAsync(user.Email, "Confirm your email", link);
        }


        public async Task ForgotPasswordAsync(ForgotPasswordDto passwordDto)
        {
            AppUser? user = await _userManager.FindByEmailAsync(passwordDto.Email);
            if (user is null)
                throw new Exception("User not found");

            if (!user.EmailConfirmed)
            {
                throw new Exception("Your email not confirmed");
            }

            var token = await _userManager.GeneratePasswordResetTokenAsync(user);

            var request = _httpContext.HttpContext.Request;

            var configuredFrontend = _configuration["Frontend:BaseUrl"];
            var frontendBaseUrl = configuredFrontend.TrimEnd('/');
            var link = $"{frontendBaseUrl}/forgot-password" +
                $"?email={Uri.EscapeDataString(user.Email)}" +
                $"&token={Uri.EscapeDataString(token)}";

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
            AppUser? user = await _userManager.Users
                                      .Include(u => u.Candidate)
                                      .Include(u => u.Employer)
            .FirstOrDefaultAsync(u => u.UserName == userDto.UsernameOrEmail || u.Email == userDto.UsernameOrEmail);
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
            AppUser? user = await _userManager.Users
                .Include(u => u.Candidate)
                .Include(u => u.Employer)
                .FirstOrDefaultAsync(u => u.RefreshToken == refresh);
            if (user is null)
                throw new UnauthorizedAccessException("Invalid refresh token. Please log in again.");

            if (user.RefreshTokenExpiredAt < DateTimeOffset.UtcNow)
                throw new UnauthorizedAccessException("Refresh token expired. Please log in again.");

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
                            user, await _userManager.GetRolesAsync(user), AccessTokenMinutes, RefreshTokenDays);
            user.RefreshToken = tokenResponses.RefreshToken;
            user.RefreshTokenExpiredAt = tokenResponses.RefreshExpireTime;
            await _userManager.UpdateAsync(user);
            return tokenResponses;
        }

        // Əvvəlki uğursuz qeydiyyatdan qalan hesab: email təsdiqlənməyib və heç bir rolu yoxdur.
        // Belə hesab istifadəçinin yenidən qeydiyyatdan keçməsinə mane olur, ona görə silinir.
        private async Task RemoveAbandonedRegistrationAsync(string email, string username)
        {
            var existing = await _userManager.Users
                .FirstOrDefaultAsync(u => u.Email == email || u.UserName == username);
            if (existing is null || existing.EmailConfirmed)
                return;
            if ((await _userManager.GetRolesAsync(existing)).Count > 0)
                return;
            await _userManager.DeleteAsync(existing);
        }

        private string BuildEmailConfirmationLink(string userId, string token, HttpRequest request)
        {
            var configuredFrontend = _configuration["Frontend:BaseUrl"];
            var frontendBaseUrl = !string.IsNullOrWhiteSpace(configuredFrontend)
                ? configuredFrontend.TrimEnd('/')
                : $"{request.Scheme}://{request.Host}";

            return $"{frontendBaseUrl}/confirm-email?userId={Uri.EscapeDataString(userId)}&token={Uri.EscapeDataString(token)}";
        }

     
    }
}
