using FluentValidation;
using JobSearch.Application.DTOs.AppUser;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.AppUser
{
    internal class EmployerRegisterDtoValidator:AbstractValidator<EmployerRegisterDto>
    {
        public EmployerRegisterDtoValidator()
        {
            RuleFor(r=>r.Name).NotEmpty().MinimumLength(2);
            RuleFor(r => r).Must(r => r.ConfirmPassword == r.Password).WithMessage("Confirm Password must be same as a password");
            RuleFor(r=>r.Bio).NotEmpty().MinimumLength(5);
            RuleFor(r => r.CityId).NotEmpty().GreaterThan(0);
            RuleFor(r=>r.EmployeeSize).NotEmpty().GreaterThan(0);
        }
    }
}
