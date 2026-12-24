using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    public class AdminCategoryController : Controller
    {
        private readonly IGenreService _genreService;

        public AdminCategoryController(IGenreService genreService)
        {
            _genreService = genreService;
        }

        public IActionResult CategoryList()
        {
            var values = _genreService.TGetAll();
            return View(values);
        }

        [HttpGet]
        public IActionResult CreateGenre()
        {
            return View();
        }

        [HttpPost]
        public IActionResult CreateGenre(Genre genre)
        {
            try
            {
                _genreService.TInsert(genre);
                return RedirectToAction("CategoryList");
            }
            catch (ValidationException ex)
            {
                foreach (var error in ex.Errors)
                {
                    ModelState.AddModelError(error.PropertyName, error.ErrorMessage);
                }
                return View(genre);
            }
        }

        public IActionResult DeleteGenre(int id)
        {
            var value = _genreService.TGetById(id);
            _genreService.TDelete(value);
            return RedirectToAction("CategoryList");
        }

        [HttpGet]
        public IActionResult UpdateGenre(int id)
        {
            var value = _genreService.TGetById(id);
            return View(value);
        }

        [HttpPost]
        public IActionResult UpdateGenre(Genre genre)
        {
            _genreService.TUpdate(genre);
            return RedirectToAction("CategoryList");
        }
    }
}
