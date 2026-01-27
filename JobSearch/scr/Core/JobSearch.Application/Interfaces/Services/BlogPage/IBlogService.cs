using JobSearch.Application.DTOs.BlogPage.Blog;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services.BlogPage
{
    public interface IBlogService
    {
        Task<IReadOnlyList<GetBlogItemDto>> GetAllAsync();
        Task<GetBlogDto> GetByIdAsync(long id);
        Task CreateAsync(PostBlogDto blogDto);
        Task UpdateAsync(long id, PutBlogDto blogDto);
        Task DeleteAsync(long id);
    }
}
