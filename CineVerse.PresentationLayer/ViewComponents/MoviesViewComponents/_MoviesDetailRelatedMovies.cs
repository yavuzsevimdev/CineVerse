using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesDetailRelatedMovies : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _MoviesDetailRelatedMovies(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke(int movieId, int? genreId)
        {
            if (movieId <= 0 || !genreId.HasValue)
            {
                return View(new List<Movie>());
            }

            var relatedMovies = _movieService.TGetSimilarMovies(
                genreId.Value,
                movieId,
                10);

            return View(relatedMovies);
        }
    }
}