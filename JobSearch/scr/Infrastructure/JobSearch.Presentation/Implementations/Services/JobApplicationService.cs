using JobSearch.Application.DTOs.JobApplication;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities;
using System.Linq.Expressions;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class JobApplicationService : IJobApplicationService
    {
        private readonly ICandidateJobRepository _repository;
        private readonly ICandidateRepository _candidateRepository;
        private readonly IJobRepository _jobRepository;
        private readonly IEmployerRepository _employerRepository;

        public JobApplicationService(
            ICandidateJobRepository repository,
            ICandidateRepository candidateRepository,
            IJobRepository jobRepository,
            IEmployerRepository employerRepository)
        {
            _repository = repository;
            _candidateRepository = candidateRepository;
            _jobRepository = jobRepository;
            _employerRepository = employerRepository;
        }

        public async Task ApplyAsync(long candidateId, long jobId)
        {
            if (!await _candidateRepository.AnyAsync(c => c.Id == candidateId))
                throw new Exception("Candidate not found");

            if (!await _jobRepository.AnyAsync(j => j.Id == jobId))
                throw new Exception("Job not found");

            if (await _repository.AnyAsync(cj => cj.CandidateId == candidateId && cj.JobId == jobId))
                return;

            _repository.Create(new CandidateJob
            {
                CandidateId = candidateId,
                JobId = jobId
            });

            await _repository.SaveChangesAsync();
        }

        public async Task RemoveAsync(long candidateId, long jobId)
        {
            var existed = (await _repository.GetAllAsync(
                filters: [x => x.CandidateId == candidateId, x => x.JobId == jobId])).FirstOrDefault();

            if (existed is null)
                throw new Exception("Application not found");

            _repository.Delete(existed);
            await _repository.SaveChangesAsync();
        }

        public async Task RemoveByEmployerAsync(long employerId, long candidateId, long jobId)
        {
            if (!await _employerRepository.AnyAsync(e => e.Id == employerId))
                throw new Exception("Employer not found");

            var existed = (await _repository.GetAllAsync(
                filters:
                [
                    x => x.CandidateId == candidateId,
                    x => x.JobId == jobId,
                    x => x.Job.EmployerUserId == employerId
                ])).FirstOrDefault();

            if (existed is null)
                throw new Exception("Application not found");

            _repository.Delete(existed);
            await _repository.SaveChangesAsync();
        }

        public async Task<IReadOnlyList<GetEmployerAppliedCandidateDto>> GetAllByEmployerAsync(long employerId, long? jobId)
        {
            if (!await _employerRepository.AnyAsync(e => e.Id == employerId))
                throw new Exception("Employer not found");

            var filters = new List<Expression<Func<CandidateJob, bool>>>
            {
                x => x.Job.EmployerUserId == employerId
            };

            if ( jobId > 0)
                filters.Add(x => x.JobId == jobId.Value);

            var applications = await _repository.GetAllAsync(
                filters: filters,
                includes: ["Candidate.AppUser", "Candidate.City.Country", "Job"]);

            return applications
                .Where(x => x.Candidate is not null && x.Candidate.AppUser is not null && x.Job is not null)
                .Select(x => new GetEmployerAppliedCandidateDto(
                    x.CandidateId,
                    x.JobId,
                    x.Job.Name,
                    x.Candidate.AppUser.Name,
                    x.Candidate.AppUser.Surname,
                    x.Candidate.AppUser.SecureUrl,
                    x.Candidate.Headline,
                    x.Candidate.MinExpectedSalary,
                    x.Candidate.MaxExpectedSalary,
                    x.Candidate.City?.Name ?? string.Empty,
                    x.Candidate.City?.Country?.Name ?? string.Empty
                ))
                .ToList();
        }
    }
}
