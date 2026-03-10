using FluentValidation;
using JobSearch.Application.DTOs.BlogPage.Blog;

namespace JobSearch.Application.Validators.BlogValidators
{
    public class PutBlogDtoValidator:AbstractValidator<PutBlogDto>
    {
        public PutBlogDtoValidator()
        {
            RuleFor(b=>b.Name)
                .NotEmpty()
                .MinimumLength(3);

            RuleFor(b => b.MainContent)
                .NotEmpty()
                .MinimumLength(3);

            RuleFor(b => b.CategoryId)
                .NotEmpty()
                .GreaterThan(0);

            RuleFor(b=>b.TagIds)
                .NotEmpty();

            RuleForEach(b=>b.TagIds)
                .NotEmpty()
                .GreaterThan(0);

            RuleFor(p => p.EmployerUserId)
                .NotEmpty();
        }
    }
}
