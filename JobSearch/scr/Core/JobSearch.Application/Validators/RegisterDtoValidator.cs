using FluentValidation;
using JobSearch.Application.DTOs.AppUser;


namespace JobSearch.Application.Validators
{
    public class RegisterDtoValidator : AbstractValidator<RegisterDto>
    {
        public RegisterDtoValidator()
        {

            RuleFor(r => r.Email)
                .NotEmpty()
                .MinimumLength(4)
                .MaximumLength(256)
                .Matches(@"^\w+([-+.']*\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$");

            RuleFor(r => r.UserName)
                .NotEmpty()
                .MinimumLength(4)
                .MaximumLength(256)
                .Matches(@"^[A-Za-z0-9-._@+]*$");

            RuleFor(r => r.Password)
                .NotEmpty()
                .MinimumLength(8);


            RuleFor(r => r)
                .Must(r => r.ConfirmPassword == r.Password)
                .WithMessage("Confirm password must be same as password");


            When(r => r.isEmployer == true, () =>
            {
                RuleFor(r => r.GetEmployer).NotNull();
                RuleFor(r => r.GetCandidate).Null();
                RuleFor(r => r.GetEmployer.Name).NotEmpty();
                RuleFor(r => r.GetEmployer.About).NotEmpty();
                RuleFor(r => r.GetEmployer.CompanySize).NotEmpty().GreaterThan(0);
                RuleFor(r => r.GetEmployer.CityId).NotEmpty().GreaterThan(0);
            });

            When(r => r.isEmployer == false, () =>
            {
                RuleFor(r => r.GetEmployer).Null();
                RuleFor(r => r.GetCandidate).NotNull();
                RuleFor(r => r.GetCandidate.Name).NotEmpty();
                RuleFor(r => r.GetCandidate.Surname).NotEmpty();

            });

        }
    }
}
