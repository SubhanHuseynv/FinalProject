using FluentValidation;
using JobSearch.Application.DTOs.CV;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.CvValidators
{
    public class PostCVDtoValidator:AbstractValidator<PostCVDto>
    {
        public PostCVDtoValidator()
        {
            RuleFor(c => c.CVs).NotEmpty().Must(e=>e.ContentType.Contains("pdf"));
            RuleFor(c => c.ResumeId).NotEmpty().GreaterThan(0);
        }
    }
}
