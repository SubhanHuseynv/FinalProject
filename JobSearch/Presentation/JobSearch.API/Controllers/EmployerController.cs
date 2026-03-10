using JobSearch.Application.DTOs.AppUser;
using JobSearch.Application.DTOs.EmployerProfile;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace JobSearch.API.Controllers
{
    [Route("[controller]/profile")]
    [ApiController]
    [Authorize(Roles = "Employer")]
    public class EmployerController : ControllerBase
    {
        private readonly IEmployerProfileService _service;

        public EmployerController(
            IEmployerProfileService service)
        {
            _service = service;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            return Ok(await _service.GetProfileAsync(id));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, PutEmployerProfileDto userDto)
        {
            await _service.UpdateProfileAsync(id, userDto);
            return NoContent();
        }

        [HttpPut("{id}/uploadImage")]
        public async Task<IActionResult> PutUploadImage(long id, [FromForm] UploadImageDto imageDto)
        {
            await _service.UploadImageAsync(id, imageDto);
            return NoContent();
        }

        [HttpDelete("{id}/deleteImage")]
        public async Task<IActionResult> DeleteImage(long id,string ImageName)
        {
            await _service.DeleteImageAsync(id,ImageName);
            return NoContent();
        }
    }
}
