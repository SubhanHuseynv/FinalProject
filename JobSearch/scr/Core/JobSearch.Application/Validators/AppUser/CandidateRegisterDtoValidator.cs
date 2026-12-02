using FluentValidation;
using JobSearch.Application.DTOs.AppUser;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.AppUser
{
    public class CandidateRegisterDtoValidator:AbstractValidator<CandidateRegisterDto>
    {
        public CandidateRegisterDtoValidator()
        {
            RuleFor(r => r.Name).NotEmpty().MinimumLength(2).Matches(@"^\p{L}[\p{L}\s\-]*$").WithMessage("{PropertyName} may contain only letters.");
            RuleFor(r => r.Surname).NotEmpty().MinimumLength(2).Matches(@"^\p{L}[\p{L}\s\-]*$").WithMessage("{PropertyName} may contain only letters.");
            RuleFor(r => r).Must(r => r.ConfirmPassword == r.Password).WithMessage("Confirm Password must be same as a password");
            RuleFor(r => r.Headline).NotEmpty().MinimumLength(2);
        }
    }
}
