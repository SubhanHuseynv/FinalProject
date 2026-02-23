using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.Interfaces.Services.BlogPage;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BlogCategoriesController : ControllerBase
    {
        private readonly ICategoryService _service;

        public BlogCategoriesController(ICategoryService service) {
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
        [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Post([FromForm]PostCategoryDto categoryDto)
        {
            await _service.CreateAsync(categoryDto);
            return Created();
        }
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,[FromForm] PutCategoryDto categoryDto)
        {
            await _service.UpdateAsync(id, categoryDto);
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
