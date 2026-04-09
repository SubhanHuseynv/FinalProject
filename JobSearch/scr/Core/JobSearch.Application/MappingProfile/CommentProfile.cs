using AutoMapper;
using JobSearch.Application.DTOs.BlogPage.Comment;
using JobSearch.Domain.Entities.BlogPage;

namespace JobSearch.Application.MappingProfile
{
    internal class CommentProfile : Profile
    {
        public CommentProfile()
        {
            CreateMap<Comment, GetCommentItemDto>()
                .ForCtorParam(nameof(GetCommentItemDto.CreatedAt), opt => opt.MapFrom(c => DateOnly.FromDateTime(c.CreatedAt)))
                .ForCtorParam(nameof(GetCommentItemDto.CreatedByName), opt => opt.MapFrom(c => c.User.Name + " " + c.User.Surname))
                .ForCtorParam(nameof(GetCommentItemDto.ReplyCount), opt => opt.MapFrom(c => c.Comments.Count()))
                .ForCtorParam(nameof(GetCommentItemDto.SecureUrl), opt => opt.MapFrom(c => c.User.SecureUrl));
            CreateMap<Comment, GetCommentDto>()
                .ForCtorParam(nameof(GetCommentDto.CreatedAt), opt => opt.MapFrom(c => DateOnly.FromDateTime(c.CreatedAt)))
                .ForCtorParam(nameof(GetCommentDto.CreatedByName), opt => opt.MapFrom(c => c.User.Name + " " + c.User.Surname))
                .ForCtorParam(nameof(GetCommentDto.Replies), opt => opt.MapFrom(c => c.Comments))
                .ForCtorParam(nameof(GetCommentDto.SecureUrl), opt => opt.MapFrom(c => c.User.SecureUrl));

            CreateMap<Comment, GetReplyInCommentDto>()
                .ForCtorParam(nameof(GetReplyInCommentDto.CreatedAt), opt => opt.MapFrom(c => DateOnly.FromDateTime(c.CreatedAt)))
                .ForCtorParam(nameof(GetReplyInCommentDto.CreatedByName), opt => opt.MapFrom(c => c.User.Name + " " + c.User.Surname))
                .ForCtorParam(nameof(GetReplyInCommentDto.SecureUrl), opt => opt.MapFrom(c => c.User.SecureUrl))
                .ForCtorParam(nameof(GetReplyInCommentDto.ReplyCount),opt=>opt.MapFrom(c=>c.Comments.Count()));

            CreateMap<PostCommentDto, Comment>()    
                .ForMember(nameof(Comment.CreatedBy), opt => opt.Ignore());

            CreateMap<PutCommentDto, Comment>();
        }
    }
}
