using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer
{
    public class GenreValidator : AbstractValidator<Genre>
    {
        public GenreValidator(IStringLocalizer<BusinessMessages> localizer)
        {
            RuleFor(x => x.GenreTitle)
                .NotEmpty()
                .WithMessage(_ => localizer["Genre_Title_Required"].Value);

            RuleFor(x => x.GenreTitle)
                .MinimumLength(3)
                .WithMessage(_ => localizer["Genre_Title_MinLength"].Value);

            RuleFor(x => x.GenreTitle)
                .MaximumLength(30)
                .WithMessage(_ => localizer["Genre_Title_MaxLength"].Value);

            RuleFor(x => x.GenreIcon)
                .NotEmpty()
                .WithMessage(_ =>localizer["Genre_Icon_Required"].Value);
        }
    }
}