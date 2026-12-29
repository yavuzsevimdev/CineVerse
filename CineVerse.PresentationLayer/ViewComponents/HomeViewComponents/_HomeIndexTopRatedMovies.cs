using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexTopRatedMovies : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexTopRatedMovies(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var movies = _movieService.TGetTopRatedMovies(8);

            return View(movies);
        }
    }
}