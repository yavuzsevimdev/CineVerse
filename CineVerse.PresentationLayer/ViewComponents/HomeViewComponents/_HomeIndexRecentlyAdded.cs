using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexRecentlyAdded : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexRecentlyAdded(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var movies = _movieService.TGetLatestMovies(8);

            return View(movies);
        }
    }
}