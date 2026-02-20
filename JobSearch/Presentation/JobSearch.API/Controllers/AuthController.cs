using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.Token;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Mvc;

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
            return Ok(await _service.LoginAsync(userDto));
        }

        [HttpPost("Refresh")]
        public async Task<IActionResult> LoginByRefresh(string refreshToken)
        {
            return Ok(await _service.LoginByRefresh(refreshToken));
        }
    }
}
