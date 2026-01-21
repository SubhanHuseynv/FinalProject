using FluentValidation;
using JobSearch.Application.DTOs.Location.Country;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.LocationValidators
{
    public class PutCountryDtoValidator:AbstractValidator<PutCountryDto>
    {
        public PutCountryDtoValidator()
        {
            RuleFor(c => c.Name)
                  .NotEmpty()
                  .Matches("^[A-Za-z]*$")
                  .WithMessage("Country name must contain signs")
                  .MaximumLength(100);
        }
    }
}
