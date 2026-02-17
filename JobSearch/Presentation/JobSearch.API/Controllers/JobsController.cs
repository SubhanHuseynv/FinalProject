using JobSearch.Application.DTOs;
using JobSearch.Application.DTOs.Job;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using Microsoft.AspNetCore.Authorization;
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
        public async Task<IActionResult> Get([FromQuery] JobQuery query)
        {
          return Ok(await _service.GetAllAsync(query));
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
        [Authorize(Roles = "Employer")]
        [HttpPost]
        public async Task<IActionResult> Post([FromBody]PostJobDto jobDto)
        {
           await _service.CreateAsync(jobDto);
            return Created();
        }
        [Authorize(Roles = "Employer")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(long id,[FromBody]PutJobDto jobDto)
        {
            await _service.UpdateAsync(id, jobDto);
            return NoContent();
        }
        [Authorize(Roles = "Employer,Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(long? id)
        {
            if (id < 1 || id is null)
                return BadRequest();
            await _service.DeleteAsync(id.Value);
            return NoContent();
        }
    }
}
