using AutoMapper;
using JobSearch.Application.DTOs.Resume;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities.Resume;
using Microsoft.Identity.Client;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class ResumeService : IResumeService
    {
        private readonly IResumeRepository _repository;
        private readonly IEducationRepository _educationRepository;
        private readonly IMapper _mapper;

        public ResumeService(
            IResumeRepository repository,
            IEducationRepository educationRepository,
            IMapper mapper)
        {
            _repository = repository;
            _educationRepository = educationRepository;
            _mapper = mapper;
        }

        public async Task<GetResumeDto> GetResumeAsync(long id)
        {
            MyResume resume = await _repository.GetByIdAsync(
                id,includes:[nameof(MyResume.CVs),nameof(MyResume.Educations),nameof(MyResume.Experiences),"Educations.School"]);
            if (resume is null)
                throw new Exception("Resume not found");

            return _mapper.Map<GetResumeDto>(resume);
        }

        public async Task UpdateAsync(long id, PutResumeDto resumeDto)
        {
            MyResume resume = await _repository.GetByIdAsync(id);
            if (resume is null)
                throw new Exception("Resume not found");

            _repository.Update(_mapper.Map(resumeDto, resume));
            await _repository.SaveChangesAsync();
        }

    }
}
