using JobSearch.Application.DTOs.BlogPage.Tag;
using JobSearch.Application.Interfaces.Repositories;
using JobSearch.Domain.Entities.BlogPage;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services.BlogPage
{
    public interface ITagService
    {
        Task<IReadOnlyList<GetTagItemDto>> GetAllAsync();

        Task<GetTagDto> GetByIdAsync(long id);

        Task CreateAsync(PostTagDto tagDto);

        Task UpdateAsync(long id, PutTagDto tagDto);

        Task DeleteAsync(long id);

    }
}
