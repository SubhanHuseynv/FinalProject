using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class AccountsController : ControllerBase
    {
        private readonly IAccountService _service;

        public AccountsController(IAccountService service)
        {
            _service = service;
        }

        [HttpPost]
        public async Task<IActionResult> Register(RegisterDto userDto)
        {
            await _service.RegisterAsync(userDto);
            return Created();
        }
        [HttpPost("Login")]
        public async Task<IActionResult> Login([FromForm]LoginDto userDto)
        {
            
            return Ok(await _service.LoginAsync(userDto));
        }
    }
}
