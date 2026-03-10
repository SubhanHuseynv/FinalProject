using FluentValidation;
using JobSearch.Application.DTOs.School;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.SchoolValidators
{
    public class PutSchoolDtoValidator:AbstractValidator<PutSchoolDto>
    {
        public PutSchoolDtoValidator()
        {
            RuleFor(s => s.Name).NotEmpty();
        }
    }
}
