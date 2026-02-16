using FluentValidation;
using JobSearch.Application.DTOs.Profil;
using Microsoft.AspNetCore.Mvc.RazorPages;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.Profile
{
    public class UpdateProfileValidator : AbstractValidator<PutProfdfdileDto>
    {
        //Bunu fronta idare ede bilersen, yeni hansinin nullable oldugun hans
        public UpdateProfileValidator()
        {
            When(p => p.GetCandidate is not null, () =>
            {
                RuleFor(p => p.GetEmployer).Empty();
                When(p => p.GetCandidate.IsShown == true, () =>
                {
                    
                    RuleFor(p => p.GetCandidate.Surname).NotEmpty();
                    RuleFor(p => p.GetCandidate.MinExpectedSalary).NotEmpty()
                    .WithMessage("your account is shown, minexpSalary must not be empty");
                    RuleFor(p => p.GetCandidate.MaxExpectedSalery).NotEmpty().GreaterThan(0)
                    .WithMessage("your account is shown, minexpSalary must not be empty");
                    RuleFor(p => p.GetCandidate.Age).NotEmpty().GreaterThan(0)
                    .WithMessage("your account is shown, maxexpSalary must not be empty");
                    RuleFor(p => p.GetCandidate.Gender).GreaterThan(0).NotEmpty()
                    .WithMessage("your account is shown, Gender field must not be empty");
                    RuleFor(p => p.GetCandidate.CityId).NotEmpty().GreaterThan(0)
                    .WithMessage("your account is shown, City field must not be empty");
                    //RuleFor(p => p.GetCandidate.PutResume.GetCV).NotEmpty()
                    //.WithMessage("your account is shown, CV field must not be empty");
                });
                When(p => p.GetCandidate.MinExpectedSalary is not null, () => RuleFor(p => p.GetCandidate.MinExpectedSalary).GreaterThan(0));
                When(p => p.GetCandidate.MaxExpectedSalery is not null, () => RuleFor(p => p.GetCandidate.MaxExpectedSalery).GreaterThan(0));
                When(p => p.GetCandidate.Age is not null, () => RuleFor(p => p.GetCandidate.Age).GreaterThan(0));
                When(p => p.GetCandidate.Gender is not null, () => RuleFor(p => p.GetCandidate.Gender).GreaterThan(0));
                When(p => p.GetCandidate.CityId is not null, () => RuleFor(p => p.GetCandidate.CityId).GreaterThan(0));

            });
            When(p => p.GetEmployer is not null, () =>
            {
                RuleFor(p => p.GetCandidate).Empty();
                RuleFor(p => p.GetEmployer.CompanySize).NotEmpty().GreaterThan(0);
                RuleFor(p => p.GetEmployer.CityId).NotEmpty().GreaterThan(0);

            });
        }
    }
}







