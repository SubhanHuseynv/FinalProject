using FluentValidation;
using JobSearch.Application.DTOs.Resume;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.ResumeValidators
{
    public class PutResumeDtoValidator:AbstractValidator<PutResumeDto>
    {
        public PutResumeDtoValidator()
        {
            When(r => !string.IsNullOrWhiteSpace(r.Number), () =>
            {
                RuleFor(r => r.Number)
                    .MinimumLength(5)
                    .Matches("^[0-9+]+$")
                    .WithMessage("Number type is not true");
            });
            RuleFor(r => r.Links)
                .NotEmpty();
        }
    }
}
