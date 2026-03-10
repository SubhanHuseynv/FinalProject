using JobSearch.Application.DTOs.SavedJob;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class SavedJobService : ISavedJobService
    {
        private readonly ICandidateSavedJobRepository _repository;
        private readonly ICandidateRepository _candidateRepository;
        private readonly IJobRepository _jobRepository;

        public SavedJobService(
            ICandidateSavedJobRepository repository,
            ICandidateRepository candidateRepository,
            IJobRepository jobRepository)
        {
            _repository = repository;
            _candidateRepository = candidateRepository;
            _jobRepository = jobRepository;
        }

        public async Task AddAsync(long candidateId, long jobId)
        {
            if (!await _candidateRepository.AnyAsync(c => c.Id == candidateId))
                throw new Exception("Candidate not found");

            if (!await _jobRepository.AnyAsync(j => j.Id == jobId))
                throw new Exception("Job not found");

            if (await _repository.AnyAsync(sj => sj.CandidateId == candidateId && sj.JobId == jobId))
                return;

            _repository.Create(new CandidateSavedJob
            {
                CandidateId = candidateId,
                JobId = jobId
            });

            await _repository.SaveChangesAsync();
        }

        public async Task RemoveAsync(long candidateId, long jobId)
        {
            var saved = (await _repository.GetAllAsync(
                filters: [x => x.CandidateId == candidateId, x => x.JobId == jobId])).FirstOrDefault();

            if (saved is null)
                throw new Exception("Saved job not found");

            _repository.Delete(saved);
            await _repository.SaveChangesAsync();
        }

        public async Task<IReadOnlyList<GetSavedJobDto>> GetAllAsync(long candidateId)
        {
            if (!await _candidateRepository.AnyAsync(c => c.Id == candidateId))
                throw new Exception("Candidate not found");

            var savedJobs = await _repository.GetAllAsync(
                filters: [x => x.CandidateId == candidateId],
                includes: ["Job.Category", "Job.Employer.AppUser", "Job.Employer.City.Country"]);

            return savedJobs
                .Where(x => x.Job is not null && x.Job.Category is not null && x.Job.Employer is not null)
                .Select(x => new GetSavedJobDto(
                    x.JobId,
                    x.Job.Name,
                    x.Job.Employer.AppUser?.Name ?? string.Empty,
                    x.Job.Employer.AppUser?.SecureUrl ?? string.Empty,
                    x.Job.Type.ToString(),
                    x.Job.MinSalary,
                    x.Job.MaxSalary,
                    x.Job.Range.ToString(),
                    x.Job.Category.Name,
                    x.Job.Employer.City?.Name ?? string.Empty,
                    x.Job.Employer.City?.Country?.Name ?? string.Empty,
                    x.Job.EndDate
                ))
                .ToList();
        }
    }
}
