using FluentValidation;
using JobSearch.Application.DTOs.Category;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.CategoryValidators
{
    public class PutCategoryDtoValidator:AbstractValidator<PutCategoryDto>
    {
        public PutCategoryDtoValidator()
        {
            RuleFor(c => c.Name)
                .NotEmpty()
                .MinimumLength(2)
                .MaximumLength(100);
                
        }
    }
}
