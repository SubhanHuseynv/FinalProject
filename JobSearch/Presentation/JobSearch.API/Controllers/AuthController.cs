using CloudinaryDotNet.Actions;
using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Email;
using JobSearch.Application.DTOs.Password;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAccountService _service;

        public AuthController(IAccountService service)
        {
            _service = service;
        }

        [HttpPost("Candidate")]
        public async Task<IActionResult> CandidateRegister([FromForm] CandidateRegisterDto userDto)
        {
            await _service.CandidateRegisterAsync(userDto);
            return Created();
        }

        [HttpPost("Employer")]
        public async Task<IActionResult> EmployerRegister([FromForm] EmployerRegisterDto userDto)
        {
            await _service.EmployerRegisterAsync(userDto);
            return Created();
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromForm] LoginDto userDto)
        {
            TokenResponsesDto responsesDto = await _service.LoginAsync(userDto);
            Response.Cookies.Append("token", responsesDto.Token, new CookieOptions()
            {
                HttpOnly = true,
                Secure = false,
                SameSite = SameSiteMode.Lax,
                Expires = responsesDto.Expires
            });
            return Ok(responsesDto);
        }

        [HttpPost("Logout")]
        public async Task<IActionResult> Logout(LogoutDto logout)
        {
            await _service.LogoutAsync(logout);
            Response.Cookies.Delete("token");
            return NoContent();
        }

        [HttpPost("Refresh")]
        public async Task<IActionResult> LoginByRefresh(string refreshToken)
        {
            return Ok(await _service.LoginByRefresh(refreshToken));
        }

        [HttpPost("confirm-email")]
        public async Task<IActionResult> ConfirmEmail([FromBody]EmailConfirmationDto confirmationDto)
        {
            await _service.ConfirmEmailAsync(confirmationDto);
            return Ok("Succesfully confirmed");
        }

        [HttpPost("resend-confirm-email")]
        public async Task<IActionResult> ResendConfirmEmail([FromBody] ResendEmailConfirmationDto confirmationDto)
        {
            await _service.ResendConfirmationEmailAsync(confirmationDto);
            return NoContent();
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword(ForgotPasswordDto passwordDto)
        {
            await _service.ForgotPasswordAsync(passwordDto);
            return NoContent();
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword(ResetPasswordDto passwordDto)
        {
            await _service.ResetPassword(passwordDto);
            return NoContent();
        }
    }
}
