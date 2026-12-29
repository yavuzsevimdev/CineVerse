using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesDetailAIInsights : ViewComponent
    {
        public IViewComponentResult Invoke(MovieDetailViewModel model)
        {
            if (model?.Movie == null)
                return Content(string.Empty);

            return View(model);
        }
    }
}