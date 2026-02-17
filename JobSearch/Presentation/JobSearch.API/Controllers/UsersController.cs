
using JobSearch.Application.DTOs.UserManager;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize(Roles = "Admin")]
    [Route("[controller]")]
    [ApiController]
    
    public class UsersController : ControllerBase
    {
        private readonly IUserManager _userManager;

        public UsersController(IUserManager userManager)
        {
            _userManager = userManager;
        }
        
        [HttpGet]
        public async Task<IActionResult> GetAll(int page,int take)
        {
            return Ok(await _userManager.GetAllUsersAsync(page,take));
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(string id)
        {
            return Ok(await _userManager.GetByIdAsync(id));
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(string id,[FromForm]PutUserDto userDto)
        {

            await _userManager.UpdateAsync(id, userDto);
            return NoContent();
        }
        [HttpPatch("{id}")]
        public async Task<IActionResult> Block(string id,BlockUserDto userDto)
        {
            await _userManager.BlockAsync(id, userDto);
            return NoContent();
        }

    }
}
