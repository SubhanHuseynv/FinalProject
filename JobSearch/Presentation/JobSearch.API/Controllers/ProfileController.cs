using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("me/[controller]")]
    [ApiController]
    public class ProfileController : ControllerBase
    {
        private readonly IProfileService _service;

        public ProfileController(IProfileService service)
        {
           _service = service;
        }

        [HttpGet("id")]
        public async Task<IActionResult> GetMe(string id)
        {
            return Ok( await _service.GetProfilAsync(id));
        }
    }
}
