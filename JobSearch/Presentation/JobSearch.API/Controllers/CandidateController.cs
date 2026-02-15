using JobSearch.Application.DTOs.CandidateProfile;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]/profile")]
    [ApiController]
    public class CandidateController : ControllerBase
    {
        private readonly ICandidateProfileService _service;

        public CandidateController(ICandidateProfileService service)
        {
           _service = service;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            return Ok(await _service.GetProfileAsync(id));
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, [FromBody] PutCandidateProfileDto userDto)
        {
            await _service.UpdateProfileAsync(id, userDto);
            return NoContent();
        }
    }
}
