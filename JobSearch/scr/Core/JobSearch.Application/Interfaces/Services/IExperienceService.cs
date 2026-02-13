using JobSearch.Application.DTOs.Experience;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IExperienceService
    {
        Task<IReadOnlyList<GetExperienceItemDto>> GetAllAsync();
        Task<GetExperienceDto> GetByIdAsync(long id);
        Task CreateAsync(PostExperienceDto experienceDto);
        Task UpdateAsync(long id, PutExperienceDto experienceDto);
        Task DeleteAsync(long id);
    }
}
