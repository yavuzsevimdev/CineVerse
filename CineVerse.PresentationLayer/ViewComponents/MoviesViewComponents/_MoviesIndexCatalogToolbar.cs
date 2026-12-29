using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesIndexCatalogToolbar : ViewComponent
    {
        public IViewComponentResult Invoke(MoviesIndexViewModel model)
        {
            return View(model);
        }
    }
}