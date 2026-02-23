using JobSearch.Application.DTOs.Location.City;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class CitiesController : ControllerBase
    {
        private readonly ICityService _service;

        public CitiesController(ICityService service)
        {
            _service = service;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] long countryId)
        {
            return Ok(await _service.GetAllAsync(countryId));
        }
        [HttpGet("id")]
        public async Task<IActionResult> GetById(long? id)
        {
            if (id < 1 || id is null)
                return BadRequest();
            return Ok(await _service.GetByIdAsync(id.Value));
        }
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Post(PostCityDto cityDto)
        {
            await _service.CreateAsync(cityDto);
            return Created();
        }
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, PutCityDto cityDto)
        {
            await _service.UpdateAsync(id, cityDto);
            return NoContent();
        }
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long id)
        {
            await _service.DeleteAsync(id);
            return NoContent();
        }
    }
}
