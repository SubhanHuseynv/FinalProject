using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class EmployersController : ControllerBase
    {
        private readonly IEmployerService _service;

        public EmployersController(IEmployerService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] EmployerQuery query)
        {
            return Ok(await _service.GetAllAsync(query));
        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetByIdAsync(long id)
        {
            return Ok(await _service.GetByIdAsync(id));
        }
    }
}
