using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize(Roles ="Admin")]
    [Route("[controller]")]
    [ApiController]
    public class SkillsController : ControllerBase
    {
        private readonly ISkillService _service;

        public SkillsController(ISkillService service)
        {
            _service = service;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }
        [HttpGet("id")]
        public async Task<IActionResult> GetById(long? id)
        {
            if (id < 1 || id is null)
                return BadRequest();
            return Ok(await _service.GetByIdAsync(id.Value));
        }
        [HttpPost]
        public async Task<IActionResult> Post(PostSkillDto skillDto)
        {
            await _service.CreateAsync(skillDto);
            return Created();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,PutSkillDto skillDto)
        {
            await _service.UpdateAsync(id,skillDto);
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
