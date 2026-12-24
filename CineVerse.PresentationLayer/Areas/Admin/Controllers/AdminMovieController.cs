using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class AdminMovieController : Controller
    {
        private readonly IMovieService _movieService;
        private readonly IGenreService _genreService;

        public AdminMovieController(IMovieService movieService, IGenreService genreService)
        {
            _movieService = movieService;
            _genreService = genreService;
        }

        public IActionResult MovieList()
        {
            var values = _movieService.TGetAll();
            return View(values);
        }

        [HttpGet]
        public IActionResult CreateMovie()
        {
            List<SelectListItem> genres = (from x in _genreService.TGetAll()
                                           select new SelectListItem
                                           {
                                               Text = x.GenreTitle,
                                               Value = x.GenreId.ToString()
                                           }).ToList();
            ViewBag.Genres = genres;
            return View();
        }

        [HttpPost]
        public IActionResult CreateMovie(Movie movie)
        {
            _movieService.TInsert(movie);
            return RedirectToAction("MovieList");
        }

        public IActionResult DeleteMovie(int id)
        {
            var value = _movieService.TGetById(id);
            _movieService.TDelete(value);
            return RedirectToAction("MovieList");
        }

        [HttpGet]
        public IActionResult UpdateMovie(int id)
        {
            List<SelectListItem> genres = (from x in _genreService.TGetAll()
                                           select new SelectListItem
                                           {
                                               Text = x.GenreTitle,
                                               Value = x.GenreId.ToString()
                                           }).ToList();
            ViewBag.Genres = genres;

            var values = _movieService.TGetById(id);

            return View(values);
        }

        [HttpPost]
        public IActionResult UpdateMovie(Movie movie)
        {
            _movieService.TUpdate(movie);
            return RedirectToAction("MovieList");
        }

        public IActionResult MovieListWithGenres()
        {
            return View(_movieService.TGetAllMoviesWithGenres());
        }

        public IActionResult MovieListWithFilter()
        {
            var values = _movieService.TGetListByFilter(x => x.MovieStatus == true).ToList();
            var values2 = _movieService.TGetListByFilter(x => x.MovieTitle.Length >= 20).ToList();
            return View(values);
        }
    }
}
