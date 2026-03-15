using JobSearch.Application.DTOs.BlogPage.Comment;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Application.Queries;
using JobSearch.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class CommentsController : ControllerBase
    {
        private readonly ICommentService _service;

        public CommentsController(ICommentService service)
        {
           _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] CommentQuery query)
        {
            return Ok(await _service.GetAllAsync(query));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(long id)
        {
            if(id <= 0 ) return BadRequest("Id is invalid");
            return Ok(await _service.GetByIdAsync(id));
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromForm]PostCommentDto commentDto)
        {
            await _service.CreateCommentAsync(commentDto);
            return Created();
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(long id, PutCommentDto commentDto)
        {
            if (id < 0) return BadRequest("Id is invalid");

            var UserId = User.FindFirst(ClaimTypes.NameIdentifier).Value;
            bool isAdmin = User.IsInRole(nameof(Roles.Admin));

           await _service.PutAsync(id, commentDto,UserId,isAdmin);
            return NoContent();
        }
        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(long id)
        {
            if (id < 0) return BadRequest("Id is invalid");

            var UserId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            bool isAdmin = User.IsInRole(nameof(Roles.Admin));

            await _service.DeleteAsync(id,UserId,isAdmin);
            return NoContent();
        }
    }
}
