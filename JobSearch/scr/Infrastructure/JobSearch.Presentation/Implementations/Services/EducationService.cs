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

        public EducationService(IEducationRepository repository,IMapper mapper)
        {
            _repository = repository;
            _mapper = mapper;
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
            _repository.Create(_mapper.Map<Education>(educationDto));
            await _repository.SaveChangesAsync();
        }
    }
}
