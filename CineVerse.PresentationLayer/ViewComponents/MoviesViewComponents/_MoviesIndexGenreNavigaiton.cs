using CineVerse.BusinessLayer.Abstract;
using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesIndexGenreNavigation : ViewComponent
    {
        private readonly IGenreService _genreService;

        public _MoviesIndexGenreNavigation(IGenreService genreService)
        {
            _genreService = genreService;
        }

        public IViewComponentResult Invoke()
        {
            var genres = _genreService.TGetActiveGenres();

            int? selectedGenreId = null;

            if (int.TryParse(HttpContext.Request.Query["genreId"], out var genreId) && genres.Any(x => x.GenreId == genreId))
            {
                selectedGenreId = genreId;
            }

            var model = new MovieGenreNavigationViewModel
            {
                Genres = genres,
                SelectedGenreId = selectedGenreId
            };

            return View(model);
        }
    }
}