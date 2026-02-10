using FluentValidation;
using JobSearch.Application.DTOs.Job;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace JobSearch.Application.Validators.JobValidators
{
    public class PostJobDtoValidator:AbstractValidator<PostJobDto>
    {
        public PostJobDtoValidator()
        {
            RuleFor(j=>j.Name)
                .NotEmpty()
                .MinimumLength(2)
                .MaximumLength(150)
                ;

            RuleFor(j => j.Description)
                .NotEmpty()
                ;

            RuleFor(j=>j.minSalary)
                .NotEmpty()
                .GreaterThan(0)
                .WithMessage("MinSalary must be greater than 0")
                .LessThan(20000)
                .WithMessage("MinSalary must be less than 20000");

            RuleFor(j => j.maxSalary)
                .NotEmpty()
                .GreaterThan(0)
                .WithMessage("MaxSalary must be greater than 0")
                .LessThan(20000)
                .WithMessage("MaxSalary must be less than 20000");

            RuleFor(j => j)
                .Must(j => j.maxSalary >= j.minSalary)
                .WithMessage("MaxSalary must be greater than minSalary");

            RuleFor(j => j.Expertise).NotEmpty();
            RuleFor(j => j.JobType).NotEmpty();
            RuleFor(j => j.Range).NotEmpty();

            RuleFor(j => j.EmployerUserId).NotEmpty()
                .WithMessage("EmployerName must not be empty");

            RuleFor(j => j.EndedAt)
                .Must(j => j > DateTime.UtcNow)
                .WithMessage("Ended Time must be greater then Now")
                .NotEmpty();

            RuleFor(j => j)
                .Must(j => j.EndedAt >= DateTime.UtcNow.AddDays(1))
                .WithMessage("Job must last at least 1 day");


            RuleFor(j=>j.SkillIds)
                .NotEmpty()
                .Must(a=>a.Count>0);

            RuleFor(j => j.Experience)
                .NotEmpty()                                                                     
                .GreaterThan(0);

            RuleFor(j => j.Responsibilities)
                .NotEmpty();
            RuleFor(j=>j.Benefits)
                .NotEmpty();
            RuleFor(j=>j.RequiredSkills)
                .NotEmpty();

            RuleForEach(j => j.Responsibilities)
                .NotEmpty();
            RuleForEach(j => j.RequiredSkills)
                 .NotEmpty();
            RuleForEach(j => j.Benefits)
                .NotEmpty();


            RuleFor(j => j.CategoryId)
                .NotEmpty();


            RuleForEach(j => j.SkillIds)
                .NotEmpty()
                .GreaterThan(0);



        }
    }
}
//{/
////    "name": "string",
////  "description": "string",
////  "range": 1,
////  "minSalary": 1000,
////  "maxSalary": 1230,
////  "expertise": 1,
////  "jobType": 1,
////  "experience": 1,
////  "categoryId": 1,
////  "employerUserId": 1,
////  "benefits": [
////    "string"
////  ],
////  "requiredSkills": [
////    "string"
////  ],
////  "responsibilities": [
////    "string"
////  ],
////  "skillIds": [
////    1
////  ]
////}