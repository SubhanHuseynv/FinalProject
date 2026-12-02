using FluentValidation;
using JobSearch.Application.DTOs.UserProfile;
using JobSearch.Application.Validators.UserManagerValidators;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.ProfileValidators
{
    public class PutUserProfileValidator:AbstractValidator<PutUserProfileDto>
    {
        public PutUserProfileValidator()
        {
            When(u => !string.IsNullOrEmpty(u.Name), () =>
                RuleFor(c => c.Name).MinimumLength(3).Matches(@"^\p{L}[\p{L}\s\-]*$").WithMessage("{PropertyName} may contain only letters."));
            
            When(u => !string.IsNullOrEmpty(u.Username), () =>
                RuleFor(c => c.Username).MinimumLength(3));

            When(u => u.Password != null, () =>
                RuleFor(u => u.OldPassword).NotEmpty().MinimumLength(3));
        }
    }
}
