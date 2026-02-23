using JobSearch.Application.DTOs.Experience;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    [Authorize(Roles = "Candidate")]
    public class ExperiencesController : ControllerBase
    {
        private readonly IExperienceService _service;

        public ExperiencesController(IExperienceService service)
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
        public async Task<IActionResult> Post(PostExperienceDto experienceDto)
        {
            await _service.CreateAsync(experienceDto);
            return Created();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,PutExperienceDto experienceDto)
        {
            await _service.UpdateAsync(id, experienceDto);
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
