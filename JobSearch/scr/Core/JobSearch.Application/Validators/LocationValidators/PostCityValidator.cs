using FluentValidation;
using JobSearch.Application.DTOs.Location.City;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.LocationValidators
{
    public class PostCityValidator:AbstractValidator<PostCityDto>
    {
        public PostCityValidator()
        {
            RuleFor(c => c.Name)
                .NotEmpty()
                .Matches(@"^[\p{L}\s\-]*$")
                .WithMessage("City name must contain signs")
                .MaximumLength(100);

            RuleFor(c => c.CountryId)
                .NotEmpty()
                .GreaterThan(0);
               
        }
    }
}
