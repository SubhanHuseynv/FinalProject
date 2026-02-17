using JobSearch.Application.DTOs.Resume;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize]
    [Route("[controller]")]
    [ApiController]
    public class ResumeController : ControllerBase
    {
        private readonly IResumeService _service;

        public ResumeController(IResumeService service)
        {
            _service = service;
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            return Ok(await _service.GetResumeAsync(id));
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,PutResumeDto resumeDto)
        {
            await _service.UpdateAsync(id, resumeDto);
            return NoContent();
        }
    }
}
