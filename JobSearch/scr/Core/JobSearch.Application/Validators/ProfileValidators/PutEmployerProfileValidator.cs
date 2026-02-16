using FluentValidation;
using JobSearch.Application.DTOs.EmployerProfile;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.CandidateProfileValidators
{
    public class PutEmployerProfileValidator:AbstractValidator<PutEmployerProfileDto>
    {
        public PutEmployerProfileValidator()
        {
            RuleFor(e=>e.About).MinimumLength(3).NotEmpty();
            RuleFor(e=>e.CompanySize).GreaterThan(0).NotEmpty();
            RuleFor(e=>e.CityId).GreaterThan(0).NotEmpty();
        }
    }
}
