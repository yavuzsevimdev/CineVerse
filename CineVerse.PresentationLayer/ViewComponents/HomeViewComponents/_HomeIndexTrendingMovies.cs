using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexTrendingMovies : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexTrendingMovies(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var movies = _movieService.TGetTrendingMovies(8);

            return View(movies);
        }
    }
}