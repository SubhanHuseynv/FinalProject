using JobSearch.Application.DTOs.Education;
using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class EducationalsController : ControllerBase
    {
        private readonly IEducationService _service;

        public EducationalsController(IEducationService service)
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
        public async Task<IActionResult> Post(PostEducationDto educationDto)
        {
            await _service.CreateAsync(educationDto);
            return Created();
        }
    }
}
