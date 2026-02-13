using JobSearch.Application.DTOs.CV;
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
    public interface ICVService
    {
        Task<IReadOnlyList<GetCVItemDto>> GetAllAsync();
        Task<GetCVDto> GetByIdAsync(long id);
        Task CreateAsync(PostCVDto cVDto);
        Task UpdateAsync(long id, PutCVDto cVDto);
        Task DeleteAsync(long id);
        
    }
}
