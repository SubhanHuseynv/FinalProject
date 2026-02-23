using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Application.DTOs.Skill;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Interfaces.Services.BlogPage;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]/blog")]
    [ApiController]
    public class BlogTagsController : ControllerBase
    {
         private readonly ITagService _service;

        public BlogTagsController(ITagService service)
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
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Post(PostTagDto tagDto)
        {
            await _service.CreateAsync(tagDto);
            return Created();
        }
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, PutTagDto tagDto)
        {
            await _service.UpdateAsync(id, tagDto);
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
