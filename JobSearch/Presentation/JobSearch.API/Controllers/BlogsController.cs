using JobSearch.Application.DTOs.BlogPage.Blog;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Application.Queries;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BlogsController : ControllerBase
    {
        private readonly IBlogService _service;

        public BlogsController(IBlogService service)
        {
            _service = service;
        }
        //[Authorize(Roles ="Employer,Admin")]
        //[Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery]BlogQuery query)
        {
            return Ok(await _service.GetAllAsync(query));
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            return Ok(await (_service.GetByIdAsync(id)));
        }
        [HttpPost]
        public async Task<IActionResult> Post([FromForm]PostBlogDto blogDto)
        {
            await _service.CreateAsync(blogDto);
            return Created();
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,[FromForm]PutBlogDto blogDto)
        {
            await _service.UpdateAsync(id,blogDto);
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
