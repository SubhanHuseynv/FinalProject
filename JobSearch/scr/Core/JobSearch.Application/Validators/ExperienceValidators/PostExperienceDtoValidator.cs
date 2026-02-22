using FluentValidation;
using JobSearch.Application.DTOs.Experience;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.ExperienceValidators
{
    public class PostExperienceDtoValidator:AbstractValidator<PostExperienceDto>
    {
        public PostExperienceDtoValidator()
        {
            RuleFor(e => e.Title)
                .MinimumLength(3)
                .MaximumLength(150)
                .NotEmpty();
            RuleFor(e => e.Company)
                .MinimumLength(3)
                .MaximumLength(100)
                .NotEmpty();

            RuleFor(e => e.ResumeId)
                .NotEmpty()
                .GreaterThan(0);

            RuleFor(e => e.StartDate)
                .NotEmpty();

            RuleFor(e => e.EndDate)
                .NotNull()
                .When(e => !e.IsCurrent)
                .WithMessage("EndDate is required when current is false");

            RuleFor(e => e.EndDate)
                .Must((e, endDate) => e.IsCurrent || (endDate.HasValue && endDate.Value > e.StartDate.AddDays(1)))
                .WithMessage("EndDate is invalid");

            RuleFor(e => e.EndDate)
                .Must((e, endDate) => !e.IsCurrent || endDate is null)
                .WithMessage("EndDate must be empty when current is true");
        }
    }
}
