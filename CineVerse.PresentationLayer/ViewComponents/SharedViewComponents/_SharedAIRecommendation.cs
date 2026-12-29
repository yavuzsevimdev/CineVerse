using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.LayoutViewComponents
{
    public class _SharedAIRecommendation : ViewComponent
    {
        public IViewComponentResult Invoke()
        {
            return View();
        }
    }
}
