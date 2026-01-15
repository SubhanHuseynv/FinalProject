using JobSearch.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface IProductService
    {
        Task<IReadOnlyList<GetJobItemDto>> GetAllAsync();
    }
}
