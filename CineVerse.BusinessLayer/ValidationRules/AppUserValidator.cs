using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.ValidationRules
{
    public class AppUserValidator : AbstractValidator<AppUser>
    {
        public AppUserValidator(IStringLocalizer<BusinessMessages> localizer)
        {
            RuleFor(x => x.Name)
                .NotEmpty()
                .WithMessage(localizer["AppUser_Name_Required"].Value);
        }
    }
}
