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
            When(c => !string.IsNullOrEmpty(c.Headline), () =>
                RuleFor(c => c.Headline).MinimumLength(3));
            
            When(c => c.MinExpectedSalary.HasValue, () =>
                RuleFor(c => c.MinExpectedSalary).GreaterThanOrEqualTo(0));
            
            When(c => c.MaxExpectedSalary.HasValue, () =>
                RuleFor(c => c.MaxExpectedSalary).GreaterThanOrEqualTo(0));
            
            When(c => c.Age.HasValue, () =>
                RuleFor(c => c.Age).GreaterThan(0).LessThanOrEqualTo(100));
            
            When(c => c.Gender.HasValue, () =>
                RuleFor(c => c.Gender).InclusiveBetween(1, 2));
            
            When(c => c.CityId.HasValue, () =>
                RuleFor(c => c.CityId).GreaterThan(0));

            When(c => c.SkillIds != null && c.SkillIds.Count > 0, () =>
                RuleForEach(c => c.SkillIds).GreaterThan(0));

            When(c => c.MinExpectedSalary.HasValue && c.MaxExpectedSalary.HasValue, () =>
                RuleFor(c => c).Must(c => c.MaxExpectedSalary >= c.MinExpectedSalary)
                .WithMessage("Max expected salary must be greater than or equal to min expected salary"));

            When(c => c.IsShown == true, () =>
            {
                RuleFor(c => c.Headline).NotEmpty().WithMessage("Profile is visible, fill headline field");
                RuleFor(c => c.MinExpectedSalary).NotNull().GreaterThan(0).WithMessage("Profile is visible, fill minExpectedSalary field");
                RuleFor(c => c.MaxExpectedSalary).NotNull().GreaterThan(0).WithMessage("Profile is visible, fill maxExpectedSalary field");
                RuleFor(c => c.Age).NotNull().GreaterThan(0).WithMessage("Profile is visible, fill age field");
                RuleFor(c => c.Gender).NotNull().WithMessage("Profile is visible, fill gender field");
                RuleFor(c => c.CityId).NotNull().GreaterThan(0).WithMessage("Profile is visible, fill city field");
                RuleFor(c => c.SkillIds).NotEmpty().WithMessage("Profile is visible, fill skills field");
                RuleFor(c => c.Overview).NotEmpty().WithMessage("Profile is visible, fill overview field");
            });
        }
    }
}
