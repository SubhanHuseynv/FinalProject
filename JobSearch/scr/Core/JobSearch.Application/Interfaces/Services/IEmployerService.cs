using JobSearch.Application.DTOs.Employer;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IEmployerService
    {
        Task<IReadOnlyList<GetEmployerItemDto>> GetAllAsync(int page,int take);
        Task<GetEmployerDto> GetByIdAsync(long id);
    }
}
