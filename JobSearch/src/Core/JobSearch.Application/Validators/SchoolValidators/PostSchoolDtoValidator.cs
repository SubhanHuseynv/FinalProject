using FluentValidation;
using JobSearch.Application.DTOs.School;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.SchoolValidators
{
    public class PostSchoolDtoValidator : AbstractValidator<PostSchoolDto>
    {
        public PostSchoolDtoValidator()
        {
            RuleFor(s=>s.ImageFile).NotEmpty();
            RuleFor(s=>s.Name).NotEmpty();
        }
    }
}
