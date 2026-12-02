using FluentValidation;
using JobSearch.Application.DTOs.Location.Country;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.LocationValidators
{
    public class PostCountryDtoValidator:AbstractValidator<PostCountryDto>
    {
        public PostCountryDtoValidator()
        {
            RuleFor(c => c.Name)
                .NotEmpty()
                .Matches(@"^[\p{L}\s\-]*$")
                .WithMessage("Country name must contain signs")
                .MaximumLength(100);
        }
    }
}
