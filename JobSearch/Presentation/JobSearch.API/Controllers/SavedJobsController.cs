using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize(Roles = "Candidate")]
    [Route("[controller]")]
    [ApiController]
    public class SavedJobsController : ControllerBase
    {
        private readonly ISavedJobService _service;

        public SavedJobsController(ISavedJobService service)
        {
            _service = service;
        }

        [HttpGet("{candidateId}")]
        public async Task<IActionResult> GetAll(long candidateId)
        {
            return Ok(await _service.GetAllAsync(candidateId));
        }

        [HttpPost("{candidateId}/{jobId}")]
        public async Task<IActionResult> Post(long candidateId, long jobId)
        {
            await _service.AddAsync(candidateId, jobId);
            return NoContent();
        }

        [HttpDelete("{candidateId}/{jobId}")]
        public async Task<IActionResult> Delete(long candidateId, long jobId)
        {
            await _service.RemoveAsync(candidateId, jobId);
            return NoContent();
        }
    }
}
