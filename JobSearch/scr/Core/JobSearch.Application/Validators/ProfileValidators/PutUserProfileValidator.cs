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
            RuleFor(c => c.Name).NotEmpty().MinimumLength(3).Matches("^[a-zA-Z]+$");
            RuleFor(c => c.Username).NotEmpty().MinimumLength(3);

            When(u=>u.Password != null,()=>RuleFor(u=>u.OldPassword).NotEmpty().MinimumLength(3));
        }
    }
}
