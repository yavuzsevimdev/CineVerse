using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.ValidationRules
{
    public class ReviewValidator : AbstractValidator<Review>
    {
        public ReviewValidator(
            IStringLocalizer<BusinessMessages> localizer)
        {
            RuleFor(x => x.ReviewTitle)
                .NotEmpty()
                .WithMessage(_ => localizer["Review_Title_Required"].Value)
                .MinimumLength(5)
                .WithMessage(localizer["Review_Title_MinLength"].Value)
                .MaximumLength(100)
                .WithMessage(localizer["Review_Title_MaxLength"].Value);

            RuleFor(x => x.ReviewComment)
                .NotEmpty()
                .WithMessage(localizer["Review_Comment_Required"].Value)
                .MinimumLength(20)
                .WithMessage(localizer["Review_Comment_MinLength"].Value)
                .MaximumLength(2000)
                .WithMessage(localizer["Review_Comment_MaxLength"].Value);

            RuleFor(x => x.ReviewRating)
                .InclusiveBetween(1, 10)
                .WithMessage(localizer["Review_Rating_Invalid"].Value);

            RuleFor(x => x.MovieId)
                .GreaterThan(0)
                .WithMessage(localizer["Review_Movie_Required"].Value);

            RuleFor(x => x.AppUserId)
                .NotEmpty()
                .WithMessage(localizer["Review_User_Required"].Value);
        }
    }
}
