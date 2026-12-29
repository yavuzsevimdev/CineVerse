using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesDetailCast : ViewComponent
    {
        public IViewComponentResult Invoke(MovieDetailViewModel model)
        {
            return View(model);
        }
    }
}