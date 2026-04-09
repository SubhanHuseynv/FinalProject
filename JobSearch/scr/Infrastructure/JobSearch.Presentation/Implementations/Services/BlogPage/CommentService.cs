using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Comment;
using JobSearch.Application.Interfaces.Repositories.BlogPage;
using JobSearch.Application.Interfaces.Services;
using JobSearch.Application.Interfaces.Services.BlogPage;
using JobSearch.Application.Queries;
using JobSearch.Domain.Entities;
using JobSearch.Domain.Entities.BlogPage;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata;

namespace JobSearch.Persistence.Implementations.Services.BlogPage
{
    internal class CommentService : ICommentService
    {
        private readonly ICommentRepository _repository;
        private readonly UserManager<AppUser> _userManager;
        private readonly IBlogRepository _blogRepository;
        private readonly IMapper _mapper;

        public CommentService(
            ICommentRepository repository,
            UserManager<AppUser> userManager,
            IBlogRepository blogRepository,
            IMapper mapper)
        {
            _repository = repository;
            _userManager = userManager;
            _blogRepository = blogRepository;
            _mapper = mapper;
        }
        public async Task<GetCommentsResponseDto> GetAllAsync(CommentQuery query)
        {
            IReadOnlyList<Comment> comments = await _repository.GetAllAsync(filters: [c =>c.BlogId ==query.BlogId], includes: [nameof(Comment.User), nameof(Comment.Comments)]);
            return
                new GetCommentsResponseDto(
                    CommentCount: comments.Count(),
                    Comments: _mapper.Map<IReadOnlyList<GetCommentItemDto>>(comments.Where(c => c.CommentId == null))
                );
        }

        public async Task<GetCommentDto> GetByIdAsync(long id)
        {
            Comment comment = await _repository.GetByIdAsync(id, includes: [nameof(Comment.User), "Comments.User", "Comments.Comments", nameof(Comment.ReplyComment)]);
            if (comment is null) throw new Exception("Comment not found");
            return _mapper.Map<GetCommentDto>(comment);
        }

        public async Task CreateCommentAsync(PostCommentDto commentDto)
        {
            AppUser user = await _userManager.Users.FirstOrDefaultAsync(u => u.Id == commentDto.UserId);
            if (user is null) throw new Exception("User not found");

            bool blogResult = await _blogRepository.AnyAsync(b => b.Id == commentDto.BlogId);
            if (blogResult == false) throw new Exception("Blog not found");

            if (commentDto.CommentId is not null)
            {
                bool commentResult = await _repository.AnyAsync(c => c.Id == commentDto.CommentId);
                if (!commentResult) throw new Exception("Comment not found");
            }
            Comment comment = _mapper.Map<Comment>(commentDto);
            comment.CreatedBy = user.UserName;

            _repository.Create(comment);
            await _repository.SaveChangesAsync();
        }

        public async Task PutAsync(long id, PutCommentDto commentDto, string UserId, bool isAdmin)
        {
            Comment comment = await _repository.GetByIdAsync(id);
            if (comment is null) throw new Exception("Comment not found");

            if (!isAdmin && comment.UserId != UserId)
                throw new Exception("User is not accessable");

            _repository.Update(_mapper.Map(commentDto, comment));
            await _repository.SaveChangesAsync();
        }

        public async Task DeleteAsync(long id, string UserId, bool isAdmin)
        {
            Comment comment = await _repository.GetByIdAsync(id);
            if (comment is null) throw new Exception("Comment not found");

            if (!isAdmin && comment.UserId != UserId)
                throw new Exception("User is not accessable");

            await _deleteRelatedComment(comment.Id);
            _repository.Delete(comment);
            await _repository.SaveChangesAsync();
           
        }

        private async Task _deleteRelatedComment(long commentId)
        {
           IEnumerable<Comment> comments =await _repository.GetAllAsync(filters: [c=>c.CommentId == commentId]);
            if (comments.Any())
            {
                foreach (var comment in comments)
                {
                    await _deleteRelatedComment(comment.Id);
                    _repository.Delete(comment);
                }
            }
        }

   
    }
}
