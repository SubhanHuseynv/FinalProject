using JobSearch.Application.DTOs.CV;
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
    public class CVsController : ControllerBase
    {
        private readonly ICVService _service;

        public CVsController(ICVService service)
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
        public async Task<IActionResult> Post([FromForm]PostCVDto cVDto)
        {
            await _service.CreateAsync(cVDto);
            return Created();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,[FromForm]PutCVDto cVDto)
        {
            await _service.UpdateAsync(id, cVDto);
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
