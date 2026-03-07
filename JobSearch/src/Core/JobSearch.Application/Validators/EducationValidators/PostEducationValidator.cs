using FluentValidation;
using JobSearch.Application.DTOs.Education;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.EducationValidators
{
    public class PostEducationValidator : AbstractValidator<PostEducationDto>
    {
        public PostEducationValidator()
        {
            RuleFor(p => p.Field)
                .NotEmpty();
            RuleFor(p => p.StartDate)
                .NotNull();
            RuleFor(p => p.EndDate)
            .NotEmpty();

            RuleFor(p=>p)
                .Must(p=>p.EndDate > p.StartDate)
                .WithMessage("Date is not true");

            
        }
    }
}
