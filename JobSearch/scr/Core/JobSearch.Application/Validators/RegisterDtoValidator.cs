using FluentValidation;
using JobSearch.Application.DTOs.AppUser;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators
{
    internal class RegisterDtoValidator : AbstractValidator<RegisterDto>
    {
        public RegisterDtoValidator()
        {


            RuleFor(r => r.Email)
                .NotEmpty()
                .MinimumLength(4)
                .MaximumLength(256)
                .Matches(@"^\w+([-+.']*\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$");

            RuleFor(r => r.UserName)
                .NotEmpty()
                .MinimumLength(4)
                .MaximumLength(256)
                .Matches(@"^[A-Za-z0-9-._@+]*$");

            RuleFor(r => r.Password)
                .NotEmpty()
                .MinimumLength(8);


            RuleFor(r => r)
                .Must(r => r.ConfirmPassword == r.Password);

            When(r => r.GetEmployer is not null, () =>
            {
                RuleFor(r => r.GetCandidate).Null();
            });
            When(r => r.GetCandidate is not null, () =>
            {
                RuleFor(r => r.GetEmployer).Null();
            });
        }
    }
}
