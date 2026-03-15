using JobSearch.Application.DTOs.BlogPage.Comment;
using JobSearch.Application.Queries;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Interfaces.Services.BlogPage
{
    public interface ICommentService
    {
        Task<IReadOnlyList<GetCommentItemDto>> GetAllAsync(CommentQuery query);
        Task<GetCommentDto> GetByIdAsync(long id);
        Task CreateCommentAsync(PostCommentDto commentDto);
        Task PutAsync(long id, PutCommentDto commentDto, string UserId, bool isAdmin);
        Task DeleteAsync(long id, string UserId, bool isAdmin);
    }
}
