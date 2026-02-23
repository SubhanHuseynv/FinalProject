using JobSearch.Application.DTOs.Category;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _service;

        public CategoriesController(ICategoryService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll(int page,int take)
        {
            return Ok(await _service.GetAllAsync(page,take));
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long? id)
        {
            if(id == null || id < 1)
            {
                return BadRequest();
            }
            return Ok(await _service.GetByIdAsync(id.Value));
        }
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Post([FromForm] PostCategoryDto categoryDto)
        {
           await _service.CreateAsync(categoryDto);
            return Created();
        }
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id, [FromForm] PutCategoryDto categoryDto)
        {
            await _service.UpdateAsync(categoryDto,id);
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
