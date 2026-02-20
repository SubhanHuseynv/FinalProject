using FluentValidation;
using JobSearch.Application.DTOs.CandidateProfile;
using Microsoft.EntityFrameworkCore.Metadata;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.CandidateProfileValidators
{
    public class PutCandidateProfileValidator:AbstractValidator<PutCandidateProfileDto>
    {
        public PutCandidateProfileValidator()
        {
            RuleFor(c => c.Headline).NotEmpty().MinimumLength(3);
            RuleFor(c => c.MinExpectedSalary).GreaterThan(0);
            RuleFor(c => c.MaxExpectedSalary).GreaterThan(0);
            RuleFor(c => c.Age).GreaterThan(0);
            RuleFor(c => c.Gender).GreaterThan(0);
            RuleFor(c => c.CityId).GreaterThan(0);

            RuleForEach(c => c.SkillIds).GreaterThan(0);

            When(c => c.MinExpectedSalary > 0  || c.MaxExpectedSalary > 0, () =>
            RuleFor(c => c).Must(c => c.MaxExpectedSalary >= c.MinExpectedSalary)
            .WithMessage("Max expected salary must be greater than min expected salary"));

            When(c => c.IsShown == true, () =>
            {
                RuleFor(c => c.Headline).NotEmpty().WithMessage("Profile is visible, fill headline field");
                RuleFor(c => c.MinExpectedSalary).GreaterThan(0).NotEmpty().WithMessage("Profile is visible, fill minExpectedSalary field");
                RuleFor(c => c.MaxExpectedSalary).GreaterThan(0).NotEmpty().WithMessage("Profile is visible, fill maxExpectedSalary field");
                RuleFor(c=>c.Age).GreaterThan(0).NotEmpty().WithMessage("Profile is visible, fill age field");
                RuleFor(c=>c.Gender).NotEmpty().WithMessage("Profile is visible, fill gender field");
                RuleFor(c=>c.CityId).GreaterThan(0).NotEmpty().WithMessage("Profile is visible, fill city field");
                RuleFor(c=>c.SkillIds).NotEmpty().WithMessage("Profile is visible, fill skills field");
                RuleFor(c => c.Overview).NotEmpty().WithMessage("Profile is visible, fill overview field");

                RuleForEach(c => c.SkillIds).GreaterThan(0).NotEmpty();
            });
        }
    }
}
