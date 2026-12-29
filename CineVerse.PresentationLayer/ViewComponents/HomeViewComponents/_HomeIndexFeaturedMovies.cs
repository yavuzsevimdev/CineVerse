using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexFeaturedMovies : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexFeaturedMovies(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var movies = _movieService.TGetFeaturedMovies(1);

            return View(movies);
        }
    }
}