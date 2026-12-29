using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesDetailOverview : ViewComponent
    {
        public IViewComponentResult Invoke(MovieDetailViewModel model)
        {
            return View(model);
        }
    }
}