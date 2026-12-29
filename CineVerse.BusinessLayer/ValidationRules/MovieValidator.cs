using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.ValidationRules
{
    public class MovieValidator : AbstractValidator<Movie>
    {
        public MovieValidator(IStringLocalizer<BusinessMessages> localizer)
        {
            RuleFor(x => x.MovieTitle)
                .NotEmpty()
                .WithMessage(_ => localizer["Movie_Title_Required"].Value)
                .MaximumLength(200)
                .WithMessage(_ => localizer["Movie_Title_MaxLength"].Value);

            RuleFor(x => x.MovieOriginalTitle)
                .MaximumLength(200)
                .WithMessage(_ => localizer["Movie_OriginalTitle_MaxLength"].Value);

            RuleFor(x => x.MovieDescription)
                .NotEmpty()
                .WithMessage(_ => localizer["Movie_Description_Required"].Value)
                .MaximumLength(5000)
                .WithMessage(_ => localizer["Movie_Description_MaxLength"].Value);

            RuleFor(x => x.MovieTagline)
                .MaximumLength(300)
                .WithMessage(_ => localizer["Movie_Tagline_MaxLength"].Value);

            RuleFor(x => x.MovieReleaseDate)
                .Must(date => date != default)
                .WithMessage(_ => localizer["Movie_ReleaseDate_Required"].Value);

            RuleFor(x => x.MovieDuration)
                .InclusiveBetween(1, 600)
                .WithMessage(_ => localizer["Movie_Duration_Invalid"].Value);

            RuleFor(x => x.MovieImdbRating)
                .InclusiveBetween(0, 10)
                .WithMessage(_ => localizer["Movie_ImdbRating_Invalid"].Value);

            RuleFor(x => x.MovieBudget)
                .GreaterThanOrEqualTo(0)
                .WithMessage(_ => localizer["Movie_Budget_Invalid"].Value);

            RuleFor(x => x.MovieBoxOffice)
                .GreaterThanOrEqualTo(0)
                .WithMessage(_ => localizer["Movie_BoxOffice_Invalid"].Value);

            RuleFor(x => x.MovieViewCount)
                .GreaterThanOrEqualTo(0)
                .WithMessage(_ => localizer["Movie_ViewCount_Invalid"].Value);

            RuleFor(x => x.MovieAgeRating)
                .MaximumLength(20)
                .WithMessage(_ => localizer["Movie_AgeRating_MaxLength"].Value);

            RuleFor(x => x.MovieQuality)
                .MaximumLength(50)
                .WithMessage(_ => localizer["Movie_Quality_MaxLength"].Value);

            RuleFor(x => x.MovieLanguage)
                .MaximumLength(100)
                .WithMessage(_ => localizer["Movie_Language_MaxLength"].Value);

            RuleFor(x => x.MovieCountry)
                .MaximumLength(100)
                .WithMessage(_ => localizer["Movie_Country_MaxLength"].Value);

            RuleFor(x => x.MoviePosterUrl)
                .Must(IsValidOptionalUrl)
                .WithMessage(_ => localizer["Movie_PosterUrl_Invalid"].Value);

            RuleFor(x => x.MovieCoverImageUrl)
                .Must(IsValidOptionalUrl)
                .WithMessage(_ => localizer["Movie_CoverImageUrl_Invalid"].Value);

            RuleFor(x => x.MovieTrailerUrl)
                .Must(IsValidOptionalUrl)
                .WithMessage(_ => localizer["Movie_TrailerUrl_Invalid"].Value);

            RuleFor(x => x.MovieVideoUrl)
                .Must(IsValidOptionalUrl)
                .WithMessage(_ => localizer["Movie_VideoUrl_Invalid"].Value);
        }

        private static bool IsValidOptionalUrl(string? url)
        {
            if (string.IsNullOrWhiteSpace(url))
                return true;

            if (!Uri.TryCreate(url, UriKind.RelativeOrAbsolute, out var uri))
                return false;

            return !uri.IsAbsoluteUri ||
                   uri.Scheme == Uri.UriSchemeHttp ||
                   uri.Scheme == Uri.UriSchemeHttps;
        }
    }
}
