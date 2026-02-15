using JobSearch.Application.DTOs.Profil;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]/me")]
    [ApiController]
    public class ProfileController : ControllerBase
    {
        private readonly IProfileService _service;

        public ProfileController(IProfileService service)
        {
            _service = service;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetMe(string id)
        {
            return Ok(await _service.GetProfilAsync(id));
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(string id, [FromBody] PutProfdfdileDto profilDto)
        {
            await _service.UpdateProfileAsync(id, profilDto);
            return NoContent();
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(string id)
        {
            await _service.DeleteProfileAsync(id);
            return NoContent();
        }
    }
}
