using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.ValidationRules
{
    public class ActorValidator : AbstractValidator<Actor>
    {
        public ActorValidator(IStringLocalizer<BusinessMessages> localizer)
        {
            RuleFor(x => x.ActorName)
                .NotEmpty()
                .WithMessage(localizer["Actor_Name_Required"].Value)
                .MinimumLength(2)
                .WithMessage(localizer["Actor_Name_MinLength"].Value)
                .MaximumLength(50)
                .WithMessage(localizer["Actor_Name_MaxLength"].Value);

            RuleFor(x => x.ActorSurname)
                .NotEmpty()
                .WithMessage(localizer["Actor_Surname_Required"].Value)
                .MaximumLength(50)
                .WithMessage(localizer["Actor_Surname_MaxLength"].Value);

            RuleFor(x => x.ActorBirthDate)
                .Must(date => !date.HasValue || date.Value.Date <= DateTime.Today)
                .WithMessage(_ =>
                    localizer["Actor_BirthDate_Invalid"].Value);

            RuleFor(x => x.ActorBirthPlace)
                .NotEmpty()
                .WithMessage(localizer["Actor_BirthPlace_Required"].Value);

            RuleFor(x => x.ActorNationality)
                .NotEmpty()
                .WithMessage(localizer["Actor_Nationality_Required"].Value);

            RuleFor(x => x.ActorBiography)
                .MaximumLength(2000)
                .WithMessage(localizer["Actor_Biography_MaxLength"].Value);

            RuleFor(x => x.ActorImageUrl)
                .Must(url =>
                    string.IsNullOrWhiteSpace(url) ||
                    (Uri.TryCreate(url, UriKind.Absolute, out var uri) &&
                     (uri.Scheme == Uri.UriSchemeHttp ||
                      uri.Scheme == Uri.UriSchemeHttps)))
                .WithMessage(localizer["Actor_ImageUrl_Invalid"].Value);
        }
    }
}
