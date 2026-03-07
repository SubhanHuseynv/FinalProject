using FluentValidation;
using JobSearch.Application.DTOs.BlogPage.Blog;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.BlogValidators
{
    public class PostBlogDtoValidator:AbstractValidator<PostBlogDto>
    {
        public PostBlogDtoValidator()
        {
            RuleFor(p => p.Name)
                 .NotEmpty()
                 .MinimumLength(3);
                 
            RuleFor(p=>p.MainContent)
                .NotEmpty()
                .MinimumLength(3);

            RuleFor(p=>p.Category)
                .NotEmpty()
                .GreaterThan(0);

            RuleFor(p=>p.GetTags)
                .NotEmpty();

            RuleForEach(p=>p.GetTags)
                .NotEmpty()
                .GreaterThan(0);

            RuleFor(p=>p.MainPhoto)
                .NotEmpty();

            RuleFor(p=>p.EmployerUserId) 
                .NotEmpty();

        }
    }
}
