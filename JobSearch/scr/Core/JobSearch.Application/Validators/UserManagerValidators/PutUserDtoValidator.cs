using FluentValidation;
using JobSearch.Application.DTOs.UserManager;
using JobSearch.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.UserManagerValidators
{
    public class PutUserDtoValidator:AbstractValidator<PutUserDto>
    {
        public PutUserDtoValidator()
        {
            RuleFor(u => u.Name).NotEmpty().MinimumLength(3);
            RuleFor(u => u.Username).NotEmpty().MinimumLength(3);

            RuleForEach(u => u.Roles).NotEmpty().MinimumLength(3);
            RuleFor(u => u.Roles).NotEmpty();

            When(u => u.Roles.Contains(Roles.Candidate.ToString()), 
                () => RuleFor(u => u.Surname).NotEmpty().MinimumLength(3)
            );
            When(u => u.Roles.Contains(Roles.Employer.ToString()),
               () => RuleFor(u => u.Surname).Empty().MinimumLength(3)
           );
        }
    }
}
//string Name,
//        string? Surname,
//        string Username,
//    ICollection<string> Roles