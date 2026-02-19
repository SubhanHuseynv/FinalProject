using JobSearch.Application.DTOs.Employer;
using JobSearch.Application.Queries;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEmployerService
    {
        Task<IReadOnlyList<GetEmployerItemDto>> GetAllAsync(EmployerQuery query);
        Task<GetEmployerDto> GetByIdAsync(long id);
    }
}
