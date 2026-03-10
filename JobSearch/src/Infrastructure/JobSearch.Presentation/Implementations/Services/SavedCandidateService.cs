using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.DTOs.SavedCandidate;
using JobSearch.Domain.Entities;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class SavedCandidateService : ISavedCandidateService
    {
        private readonly IEmployerCandidateRepository _repository;
        private readonly IEmployerRepository _employerRepository;
        private readonly ICandidateRepository _candidateRepository;

        public SavedCandidateService(
            IEmployerCandidateRepository repository,
            IEmployerRepository employerRepository,
            ICandidateRepository candidateRepository)
        {
            _repository = repository;
            _employerRepository = employerRepository;
            _candidateRepository = candidateRepository;
        }

        public async Task AddAsync(long employerId, long candidateId)
        {
            if (!await _employerRepository.AnyAsync(e => e.Id == employerId))
                throw new Exception("Employer not found");

            if (!await _candidateRepository.AnyAsync(c => c.Id == candidateId))
                throw new Exception("Candidate not found");

            if (await _repository.AnyAsync(sc => sc.EmployerId == employerId && sc.CandidateId == candidateId))
                return;

            _repository.Create(new EmployerCandidate
            {
                EmployerId = employerId,
                CandidateId = candidateId
            });

            await _repository.SaveChangesAsync();
        }

        public async Task RemoveAsync(long employerId, long candidateId)
        {
            var saved = (await _repository.GetAllAsync(
                filters: [sc => sc.EmployerId == employerId, sc => sc.CandidateId == candidateId])).FirstOrDefault();

            if (saved is null)
                throw new Exception("Saved candidate not found");

            _repository.Delete(saved);
            await _repository.SaveChangesAsync();
        }

        public async Task<IReadOnlyList<GetSavedCandidateDto>> GetAllAsync(long employerId)
        {
            if (!await _employerRepository.AnyAsync(e => e.Id == employerId))
                throw new Exception("Employer not found");

            var savedCandidates = await _repository.GetAllAsync(
                filters: [sc => sc.EmployerId == employerId],
                includes: ["Candidate.AppUser", "Candidate.City.Country"]);

            return savedCandidates
                .Where(sc => sc.Candidate is not null && sc.Candidate.AppUser is not null)
                .Select(sc => new GetSavedCandidateDto(
                    sc.CandidateId,
                    sc.Candidate.AppUser.Name,
                    sc.Candidate.AppUser.Surname,
                    sc.Candidate.AppUser.SecureUrl,
                    sc.Candidate.Headline,
                    sc.Candidate.MinExpectedSalary,
                    sc.Candidate.MaxExpectedSalary,
                    sc.Candidate.City?.Name ?? string.Empty,
                    sc.Candidate.City?.Country?.Name ?? string.Empty))
                .ToList();
        }
    }
}
