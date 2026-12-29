using CineVerse.BusinessLayer.Abstract;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.HomeViewComponents
{
    public class _HomeIndexHeroSlider : ViewComponent
    {
        private readonly IMovieService _movieService;

        public _HomeIndexHeroSlider(IMovieService movieService)
        {
            _movieService = movieService;
        }

        public IViewComponentResult Invoke()
        {
            var featuredMovies = _movieService.TGetFeaturedMovies(3);

            return View(featuredMovies);
        }
    }
}
