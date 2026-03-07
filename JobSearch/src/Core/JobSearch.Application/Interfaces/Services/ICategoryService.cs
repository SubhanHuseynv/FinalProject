using JobSearch.Application.DTOs.Category;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services
{
    public interface ICategoryService
    {
        Task<IReadOnlyList<GetCategoryItemDto>> GetAllAsync(int page, int take);
        Task<GetCategoryDto> GetByIdAsync(long id);
        Task CreateAsync(PostCategoryDto categoryDto);
        Task UpdateAsync(PutCategoryDto categoryDto, long id);
        Task DeleteAsync(long id);
    }
}
