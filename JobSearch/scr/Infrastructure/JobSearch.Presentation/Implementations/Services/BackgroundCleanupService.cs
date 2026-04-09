using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class BackgroundCleanupService:IBackgroundCleanupService
    {
        private readonly IJobRepository _jobRepository;

        public BackgroundCleanupService(IJobRepository jobRepository)
        {
            _jobRepository = jobRepository;
        }

        public async Task CleanupJob()
        {
            IEnumerable<Job> jobs = await _jobRepository.GetAllAsync(filters: [j=>j.EndDate <= DateTime.Now]);
            foreach (Job job in jobs)
            {
                _jobRepository.Delete(job);
            }
            await _jobRepository.SaveChangesAsync();
        }
    }
}
