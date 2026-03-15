using FluentValidation;
using JobSearch.Application.DTOs.BlogPage.Comment;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.CommentValidators
{
    public class PostCommentDtoValidator:AbstractValidator<PostCommentDto>
    {
        public PostCommentDtoValidator()
        {
            RuleFor(c=>c.Content).NotEmpty();
            RuleFor(c=>c.UserId).NotEmpty();
            RuleFor(c=>c.BlogId).NotEmpty().GreaterThan(0);
        }
    }
}
