using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Category;
using JobSearch.Application.Interfaces.Repositories;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services.BlogPage
{
    public interface ICategoryService
    {
        
        Task<IReadOnlyList<GetCategoryItemDto>> GetAllAsync();
        
        Task<GetCategoryDto> GetByIdAsync(long Id);
        
        Task CreateAsync(PostCategoryDto postCategory);
        
        Task UpdateAsync(long Id, PutCategoryDto putCategory);
       
        Task DeleteAsync(long Id);
     
    }
}
