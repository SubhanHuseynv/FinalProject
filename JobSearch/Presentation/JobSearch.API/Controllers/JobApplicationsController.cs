using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class JobApplicationsController : ControllerBase
    {
        private readonly IJobApplicationService _service;

        public JobApplicationsController(IJobApplicationService service)
        {
            _service = service;
        }

        [Authorize(Roles = "Employer")]
        [HttpGet("employer/{employerId}")]
        public async Task<IActionResult> GetAllByEmployer(long employerId, [FromQuery] long? jobId)
        {
            return Ok(await _service.GetAllByEmployerAsync(employerId, jobId));
        }

        [Authorize(Roles = "Employer")]
        [HttpDelete("employer/{employerId}/{candidateId}/{jobId}")]
        public async Task<IActionResult> DeleteByEmployer(long employerId, long candidateId, long jobId)
        {
            await _service.RemoveByEmployerAsync(employerId, candidateId, jobId);
            return NoContent();
        }

        [Authorize(Roles = "Candidate")]
        [HttpPost("{candidateId}/{jobId}")]
        public async Task<IActionResult> Post(long candidateId, long jobId)
        {
            await _service.ApplyAsync(candidateId, jobId);
            return NoContent();
        }

        [Authorize(Roles = "Candidate")]
        [HttpDelete("{candidateId}/{jobId}")]
        public async Task<IActionResult> Delete(long candidateId, long jobId)
        {
            await _service.RemoveAsync(candidateId, jobId);
            return NoContent();
        }
    }
}
