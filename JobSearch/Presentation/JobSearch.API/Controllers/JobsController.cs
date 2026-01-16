using JobSearch.Application.DTOs;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class JobsController : ControllerBase
    {
        private readonly IJobService _service;

        public JobsController(IJobService service)
        {
            _service = service;
        }
        [HttpGet]
        public async Task<IActionResult> Get()
        {
          return Ok(await _service.GetAllAsync());
        }
       [HttpGet("{id}")]
       public async Task<IActionResult> GetById(long? id)
        {
            if(id is null || id < 1)
            {
                return BadRequest();
            }
           return Ok(await _service.GetByIdAsync(id.Value));
        }
    }
}
