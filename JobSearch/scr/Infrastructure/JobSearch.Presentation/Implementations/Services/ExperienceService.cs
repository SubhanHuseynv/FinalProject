using AutoMapper;
using JobSearch.Application.DTOs.Experience;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities.Resume;
using JobSearch.Persistence.Implementations.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class ExperienceService:IExperienceService
    {
        private readonly IExperienceRepository _repository;
        private readonly IMapper _mapper;
        private readonly IResumeRepository _resumeRepository;

        public ExperienceService(
            IExperienceRepository repository,
            IMapper mapper,
            IResumeRepository resumeRepository)
        {
            _repository = repository;
            _mapper = mapper;
            _resumeRepository = resumeRepository;
        }

        public async Task<IReadOnlyList<GetExperienceItemDto>> GetAllAsync()
        {
            IReadOnlyList<Experience> experiences= await _repository.GetAllAsync();

            return _mapper.Map<IReadOnlyList<GetExperienceItemDto>>(experiences);
        }

        public async Task<GetExperienceDto> GetByIdAsync(long id)
        {
            Experience experience = await _repository.GetByIdAsync(id);
            if (experience is null)
                throw new Exception("Experience not found");

            return _mapper.Map<GetExperienceDto>(experience);
        }
        public async Task CreateAsync(PostExperienceDto experienceDto)
        {
            if (!await _resumeRepository.AnyAsync(e => e.Id == experienceDto.ResumeId))
                throw new Exception("Resume not found");

            _repository.Create(_mapper.Map<Experience>(experienceDto));
            await _repository.SaveChangesAsync();
        }
        public async Task UpdateAsync(long id, PutExperienceDto experienceDto)
        {
            Experience experience= await _repository.GetByIdAsync(id);
            if (experience is null)
                throw new Exception("Experience not found");

            _repository.Update(_mapper.Map(experienceDto, experience));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            Experience experience = await _repository.GetByIdAsync(id);
            if (experience is null)
                throw new Exception("Experience not found");

            _repository.Delete(experience);
            await _repository.SaveChangesAsync();
        }

    }
}
