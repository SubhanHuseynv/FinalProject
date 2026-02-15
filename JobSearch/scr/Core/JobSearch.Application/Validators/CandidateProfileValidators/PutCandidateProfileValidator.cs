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

            When(c => c.IsShown == true, () =>
            {
                RuleFor(c => c.Headline).NotEmpty();
                RuleFor(c => c.MinExpectedSalary).NotEmpty();
                RuleFor(c => c.MaxExpectedSalary).NotEmpty();
                RuleFor(c=>c.Age).NotEmpty();
                RuleFor(c=>c.Gender).NotEmpty();
                RuleFor(c=>c.CityId).NotEmpty();
                RuleFor(c=>c.SkillIds).NotEmpty();

                RuleForEach(c => c.SkillIds).NotEmpty();
            });
        }
    }
}
