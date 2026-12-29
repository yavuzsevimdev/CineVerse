using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.DTOs;
using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Controllers
{
    public class MoviesController : Controller
    {
        private readonly IMovieService _movieService;

        public MoviesController(IMovieService movieService)
        {
            _movieService = movieService;
        }

        [HttpGet]
        public IActionResult Index([FromQuery] MovieFilterParameters filters)
        {
            filters.Page = Math.Max(1, filters.Page);
            filters.PageSize = Math.Clamp(filters.PageSize, 1, 50);

            var result = _movieService.TSearchMovies(filters);

            var totalPages = (int)Math.Ceiling(
                result.TotalCount / (double)filters.PageSize);

            if (totalPages > 0 && filters.Page > totalPages)
            {
                filters.Page = totalPages;
                result = _movieService.TSearchMovies(filters);
            }

            var model = new MoviesIndexViewModel
            {
                Movies = result.Movies,
                TotalCount = result.TotalCount,
                Filters = filters,
                CurrentPage = filters.Page,
                PageSize = filters.PageSize
            };

            return View(model);
        }

        [HttpGet("/Movies/Detail/{slug}")]
        public IActionResult Detail(string slug)
        {
            var movie = _movieService.TGetMovieWithDetails(slug);

            var model = new MovieDetailViewModel
            {
                Movie = movie
            };

            if (movie == null)
            {
                Response.StatusCode = StatusCodes.Status404NotFound;
            }

            return View(model);
        }
    }
}