using JobSearch.Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace JobSearch.API.Controllers
{
    [Authorize(Roles = "Employer")]
    [Route("[controller]")]
    [ApiController]
    public class SavedCandidatesController : ControllerBase
    {
        private readonly ISavedCandidateService _service;

        public SavedCandidatesController(ISavedCandidateService service)
        {
            _service = service;
        }

        [HttpGet("{employerId}")]
        public async Task<IActionResult> GetAll(long employerId)
        {
            return Ok(await _service.GetAllAsync(employerId));
        }

        [HttpPost("{employerId}/{candidateId}")]
        public async Task<IActionResult> Post(long employerId, long candidateId)
        {
            await _service.AddAsync(employerId, candidateId);
            return NoContent();
        }

        [HttpDelete("{employerId}/{candidateId}")]
        public async Task<IActionResult> Delete(long employerId, long candidateId)
        {
            await _service.RemoveAsync(employerId, candidateId);
            return NoContent();
        }
    }
}
