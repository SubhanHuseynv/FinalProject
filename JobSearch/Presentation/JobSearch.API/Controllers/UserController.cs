using JobSearch.Application.DTOs.UserProfile;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize]
    [Route("[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly IUserProfileService _service;

        public UserController(IUserProfileService service)
        {
            _service = service;
        }

        [HttpGet("{id}/user")]
        public async Task<IActionResult> GetById(string id)
        {
            return Ok(await _service.GetUserProfileDto(id));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(string id, [FromForm] PutUserProfileDto profileDto)
        {
            await _service.PutUserAsync(id, profileDto);
            return NoContent();
        }

        [HttpDelete()]
        public async Task<IActionResult> Delete(DeleteUserProfileDto profileDto)
        {
            await _service.DeleteUserAsync(profileDto);
            return NoContent();
        }
    }
}
