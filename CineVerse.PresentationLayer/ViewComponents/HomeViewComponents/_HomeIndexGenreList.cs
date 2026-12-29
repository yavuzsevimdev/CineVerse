using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Home;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexGenreList : ViewComponent
    {
        private readonly IGenreService _genreService;

        public _HomeIndexGenreList(IGenreService genreService)
        {
            _genreService = genreService;
        }

        public IViewComponentResult Invoke()
        {
            var genres = _genreService.TGetActiveGenres();

            var model = genres
                .Select(genre =>
                {
                    var genreMovies = genre.Movies ?? new List<Movie>();

                    var imageUrl = genreMovies
                        .OrderByDescending(movie => movie.MovieViewCount)
                        .Select(movie => movie.MoviePosterUrl)
                        .FirstOrDefault(image => !string.IsNullOrWhiteSpace(image));

                    return new GenreHomeViewModel
                    {
                        GenreId = genre.GenreId,
                        GenreTitle = genre.GenreTitle,
                        MovieCount = genreMovies.Count,
                        ImageUrl = imageUrl,
                        CssClass = GetGenreCssClass(genre.GenreTitle)
                    };
                })
                .Where(genre => genre.MovieCount > 0)
                .OrderByDescending(genre => genre.MovieCount)
                .Take(8)
                .ToList();

            return View(model);
        }

        private static string GetGenreCssClass(string genreTitle)
        {
            return genreTitle.Trim().ToLowerInvariant() switch
            {
                "action" => "genre-card--action",
                "comedy" => "genre-card--comedy",
                "drama" => "genre-card--drama",
                "science fiction" or "science-fiction" or "sci-fi"
                    => "genre-card--scifi",
                "horror" => "genre-card--horror",
                "thriller" => "genre-card--thriller",
                "animation" => "genre-card--animation",
                "documentary" => "genre-card--documentary",
                _ => string.Empty
            };
        }
    }
}