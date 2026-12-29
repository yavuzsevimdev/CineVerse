using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexTopTen : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexTopTen(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var movies = _movieService.TGetMostViewedMovies(10);

            return View(movies);
        }
    }
}