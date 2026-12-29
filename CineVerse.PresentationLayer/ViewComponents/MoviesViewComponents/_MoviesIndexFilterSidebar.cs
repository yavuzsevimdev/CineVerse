using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesIndexFilterSidebar : ViewComponent
    {
        private readonly IMovieService _movieService;
        private readonly IGenreService _genreService;

        public _MoviesIndexFilterSidebar(
            IMovieService movieService,
            IGenreService genreService)
        {
            _movieService = movieService;
            _genreService = genreService;
        }

        public IViewComponentResult Invoke()
        {
            // Aktif filmleri getir.
            var movies = _movieService.TGetActiveMoviesForFilters();

            // Aktif türleri getir.
            var genres = _genreService.TGetActiveGenres();

            var model = new MovieFilterSidebarViewModel
            {
                TotalMovieCount = movies.Count,

                // Genre counts
                Genres = genres.Select(genre => new GenreFilterItemViewModel
                {
                    GenreId = genre.GenreId,
                    GenreTitle = genre.GenreTitle,
                    Count = movies.Count(movie => movie.GenreId == genre.GenreId)
                }).ToList(),

                // Release years
                Years = GetReleaseYears(movies),

                // Duration counts
                Under90Count = movies.Count(x => x.MovieDuration < 90),

                From90To120Count = movies.Count(x =>
                    x.MovieDuration >= 90 && x.MovieDuration < 120),

                From120To150Count = movies.Count(x =>
                    x.MovieDuration >= 120 && x.MovieDuration <= 150),

                Over150Count = movies.Count(x => x.MovieDuration > 150),

                // Countries
                Countries = GetOptions(
                    movies,
                    x => SplitValues(x.MovieCountry),
                    GetCountryResourceKey),

                // Languages
                Languages = GetOptions(
                    movies,
                    x => SplitValues(x.MovieLanguage),
                    GetLanguageResourceKey),

                // Age ratings
                AgeRatings = GetOptions(
                    movies,
                    x => new[] { x.MovieAgeRating },
                    x => x),

                // Video qualities
                Qualities = GetOptions(
                    movies,
                    x => new[] { x.MovieQuality },
                    x => x)
            };

            // Query string içerisindeki seçili filtreleri koru.
            model.SelectedGenres = GetSelectedIntegerValues("genres");

            model.SelectedDurations = GetSelectedValues("duration");
            model.SelectedCountries = GetSelectedValues("country");
            model.SelectedLanguages = GetSelectedValues("language");
            model.SelectedAgeRatings = GetSelectedValues("ageRating");
            model.SelectedQualities = GetSelectedValues("quality");

            // Selected years
            if (int.TryParse(
                GetQueryValue("minYear"),
                NumberStyles.Integer,
                CultureInfo.InvariantCulture,
                out var minYear))
            {
                model.SelectedMinYear = minYear;
            }

            if (int.TryParse(
                GetQueryValue("maxYear"),
                NumberStyles.Integer,
                CultureInfo.InvariantCulture,
                out var maxYear))
            {
                model.SelectedMaxYear = maxYear;
            }

            // Selected IMDb rating
            if (decimal.TryParse(
                GetQueryValue("minRating"),
                NumberStyles.Number,
                CultureInfo.InvariantCulture,
                out var rating))
            {
                model.SelectedMinRating = Math.Clamp(rating, 0m, 9.5m);
            }

            return View(model);
        }

        private static List<int> GetReleaseYears(IEnumerable<Movie> movies)
        {
            var years = movies
                .Select(movie => movie.MovieReleaseDate.Year)
                .Distinct()
                .ToList();

            if (!years.Any())
                return new List<int>();

            return Enumerable.Range(
                    years.Min(),
                    years.Max() - years.Min() + 1)
                .OrderByDescending(year => year)
                .ToList();
        }

        private static string[] SplitValues(string? value)
        {
            if (string.IsNullOrWhiteSpace(value))
                return Array.Empty<string>();

            return value.Split(
                    '/',
                    StringSplitOptions.RemoveEmptyEntries |
                    StringSplitOptions.TrimEntries)
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToArray();
        }

        private static List<MovieFilterOptionViewModel> GetOptions(
            IEnumerable<Movie> movies,
            Func<Movie, IEnumerable<string?>> selector,
            Func<string, string> labelKeySelector)
        {
            var movieList = movies.ToList();

            var values = movieList
                .SelectMany(selector)
                .Where(value => !string.IsNullOrWhiteSpace(value))
                .Select(value => value!.Trim())
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderBy(value => value)
                .ToList();

            return values.Select(value => new MovieFilterOptionViewModel
            {
                Value = value,
                LabelKey = labelKeySelector(value),

                Count = movieList.Count(movie =>
                    selector(movie).Any(item =>
                        string.Equals(
                            item?.Trim(),
                            value,
                            StringComparison.OrdinalIgnoreCase)))
            }).ToList();
        }

        private List<int> GetSelectedIntegerValues(string key)
        {
            return HttpContext.Request.Query[key]
                .SelectMany(value => value.Split(
                    ',',
                    StringSplitOptions.RemoveEmptyEntries |
                    StringSplitOptions.TrimEntries))
                .Select(value => int.TryParse(
                    value,
                    NumberStyles.Integer,
                    CultureInfo.InvariantCulture,
                    out var result)
                        ? (int?)result
                        : null)
                .Where(value => value.HasValue)
                .Select(value => value!.Value)
                .Distinct()
                .ToList();
        }

        private List<string> GetSelectedValues(string key)
        {
            return HttpContext.Request.Query[key]
                .SelectMany(value => value.Split(
                    ',',
                    StringSplitOptions.RemoveEmptyEntries |
                    StringSplitOptions.TrimEntries))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .ToList();
        }

        private string? GetQueryValue(string key)
        {
            return HttpContext.Request.Query[key].FirstOrDefault();
        }

        private static string GetCountryResourceKey(string value)
        {
            return value switch
            {
                "USA" => "CountryUnitedStates",
                "UK" => "CountryUnitedKingdom",
                "South Korea" => "CountrySouthKorea",
                "Australia" => "CountryAustralia",
                "Canada" => "CountryCanada",
                "South Africa" => "CountrySouthAfrica",
                _ => value
            };
        }

        private static string GetLanguageResourceKey(string value)
        {
            return $"Language{value.Replace(" ", "")}";
        }
    }
}