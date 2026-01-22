using FluentValidation;
using JobSearch.Application.DTOs.Job;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.JobValidators
{
    public class PutJobDtoValidator : AbstractValidator<PutJobDto>
    {
        public PutJobDtoValidator()
        {
            RuleFor(j => j.Name)
                    .NotEmpty()
                    .MinimumLength(2)
                    .MaximumLength(150)
                    ;

            RuleFor(j => j.Description)
                    .NotEmpty()
                    ;

            RuleFor(j => j.minSalary)
                    .NotEmpty()
                    .GreaterThan(200);

            RuleFor(j => j.maxSalary)
                    .NotEmpty()
                    .GreaterThan(200);

            RuleFor(j => j)
                    .Must(j => j.maxSalary >= j.minSalary)
                    .WithMessage("MaxSalary must be greater than minSalary");

            RuleFor(j => j.SkillIds)
                    .NotEmpty()
                    .Must(a => a.Count > 0);

            RuleFor(j => j.Experience)
                    .NotEmpty()
                    .GreaterThan(0);

            RuleFor(j => j.Responsibilities)
                .NotEmpty();
            RuleFor(j => j.Benefits)
                .NotEmpty();
            RuleFor(j => j.RequiredSkills)
                .NotEmpty();

            RuleForEach(j => j.Responsibilities)
           .NotEmpty();
            RuleForEach(j => j.RequiredSkills)
                 .NotEmpty();
            RuleForEach(j => j.Benefits)
                .NotEmpty();

            RuleFor(j => j.CityId)
                    .NotEmpty();

            RuleForEach(j => j.SkillIds)
                    .NotEmpty()
                    .GreaterThan(0);
        }
    }
}
