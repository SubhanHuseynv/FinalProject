using JobSearch.Application.DTOs.School;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ISchoolService
    {
        Task<IReadOnlyList<GetSchoolItemDto>> GetAllAsync(int page, int take);

        Task<GetSchoolDto> GetByIdAsync(long id);

        Task CreateAsync(PostSchoolDto schoolDto);
        Task UpdateAsync(long id, PutSchoolDto schoolDto);
        Task DeleteAsync(long id);



        }
}
