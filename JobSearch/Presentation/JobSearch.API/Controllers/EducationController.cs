using JobSearch.Application.DTOs.Education;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = "Candidate")]
    public class EducationController : ControllerBase
    {
        private readonly IEducationService _service;

        public EducationController(IEducationService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }
        [HttpGet("{id}")] 
        public async Task<IActionResult> GetById(long id)
        {
            return Ok(await _service.GetByIdAsync(id));
        }
        [HttpPost]
        public async Task<IActionResult> Post([FromForm]PostEducationDto educationDto)
        {
            await _service.CreateAsync(educationDto);
            return Created();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, [FromForm]PutEducationDto educationDto)
        {
            await _service.UpdateAsync(id, educationDto);
            return NoContent();
        }
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}
