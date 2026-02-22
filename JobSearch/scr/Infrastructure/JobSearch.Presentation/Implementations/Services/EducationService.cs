using AutoMapper;
using JobSearch.Application.DTOs.Education;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Persistence.Implementations.Services
{
    internal class EducationService:IEducationService
    {
        private readonly IEducationRepository _repository;
        private readonly IMapper _mapper;
        private readonly ISchoolRepository _schoolRepository;
        private readonly IResumeRepository _resumeRepository;

        public EducationService(
            IEducationRepository repository,
            IMapper mapper,
            ISchoolRepository schoolRepository,
            IResumeRepository resumeRepository
            )
        {
            _repository = repository;
            _mapper = mapper;
            _schoolRepository = schoolRepository;
            _resumeRepository = resumeRepository;
        }
        public async Task<IReadOnlyList<GetEducationItemDto>> GetAllAsync()
        {
            IReadOnlyList<Education> educations = await _repository.GetAllAsync(includes:nameof(Education.School));
            return _mapper.Map<IReadOnlyList<GetEducationItemDto>>(educations);
        }
        public async Task<GetEducationDto> GetByIdAsync(long id)
        {
            Education education= await _repository.GetByIdAsync(id,includes:nameof(Education.School));
            if(education is null)
            {
                throw new Exception("This entity not found");
            }
            return _mapper.Map<GetEducationDto>(education);
        }
        public async Task CreateAsync(PostEducationDto educationDto)
        {
            bool result = await _schoolRepository.AnyAsync(s => s.Id == educationDto.SchoolId);
            if (!result)
                throw new Exception("This School does not exists");

            if (!await _resumeRepository.AnyAsync(r => r.Id == educationDto.ResumeId))
                throw new Exception("Resume not found");

            var education = _mapper.Map<Education>(educationDto);
            education.MyResumeId = educationDto.ResumeId;
            _repository.Create(education);
            await _repository.SaveChangesAsync();
        }

        public async Task UpdateAsync(long id,PutEducationDto educationDto)
        {
            bool result = await _schoolRepository.AnyAsync(s => s.Id == educationDto.SchoolId);
            if (!result)
                throw new Exception("This School does not exists");

            Education education = await _repository.GetByIdAsync(id);
            if (education is null)
            {
                throw new Exception("This education not found");
            }


            _repository.Update(_mapper.Map(educationDto, education));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id)
        {
            Education education= await _repository.GetByIdAsync(id);
            if(education is null)
            {
                throw new Exception("This education not found");
            }
            _repository.Delete(education);
            await _repository.SaveChangesAsync();
        }
    }
}
