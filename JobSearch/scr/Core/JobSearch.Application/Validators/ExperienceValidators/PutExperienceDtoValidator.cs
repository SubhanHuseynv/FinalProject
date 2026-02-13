using FluentValidation;
using JobSearch.Application.DTOs.Experience;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.ExperienceValidators
{
    public class PutExperienceDtoValidator:AbstractValidator<PutExperienceDto>
    {
        public PutExperienceDtoValidator()
        {
            RuleFor(e => e.Title)
                .MinimumLength(3)
                .MaximumLength(150)
                .NotEmpty();
            RuleFor(e => e.Company)
                .MinimumLength(3)
                .MaximumLength(100)
                .NotEmpty();


            RuleFor(e => e.StartDate)
                .NotEmpty();

            RuleFor(e => e)
                .Must(e => e.EndDate > e.StartDate.AddDays(1))
                .WithMessage("EndDate is invalid");
        }
    }
}
