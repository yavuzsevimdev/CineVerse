using Microsoft.Extensions.Localization;
using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Areas.Admin.Models.Shared;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using CineVerse.PresentationLayer.Areas.Admin.Reports;


namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    [Authorize(Roles = "Admin")]
    public class MovieController : Controller
    {
        private readonly IMovieService _movieService;
        private readonly IGenreService _genreService;
        private readonly IActorService _actorService;
        private readonly IMovieActorService _movieActorService;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public MovieController(IMovieService movieService, IGenreService genreService, IActorService actorService, IMovieActorService movieActorService, IStringLocalizer<SharedResource> localizer)
        {
            _localizer = localizer;
            _movieService = movieService;
            _genreService = genreService;
            _actorService = actorService;
            _movieActorService = movieActorService;
        }

        public IActionResult MovieList()
        {
            var values = _movieService.TGetAll();
            return View(values);
        }

        private void LoadMovieFormData(List<MovieCastInputModel>? castMembers = null)
        {
            ViewBag.Genres = _genreService.TGetAll()
                .Select(x => new SelectListItem
                {
                    Text = _localizer[x.GenreTitle].Value,
                    Value = x.GenreId.ToString()
                })
                .ToList();

            ViewBag.Actors = _actorService.TGetActiveActors()
                .OrderBy(x => x.ActorName)
                .ThenBy(x => x.ActorSurname)
                .Select(x => new SelectListItem
                {
                    Text = $"{x.ActorName} {x.ActorSurname}",
                    Value = x.ActorId.ToString()
                })
                .ToList();

            ViewBag.CastMembers = castMembers ?? new List<MovieCastInputModel>();
        }
        private void LoadUpdateFormData(List<MovieCastInputModel>? castMembers = null)
        {
            ViewBag.Genres = _genreService.TGetAll()
                .Select(x => new SelectListItem
                {
                    Text = _localizer[x.GenreTitle].Value,
                    Value = x.GenreId.ToString()
                })
                .ToList();

            ViewBag.Actors = _actorService.TGetAll()
                .OrderBy(x => x.ActorName)
                .ThenBy(x => x.ActorSurname)
                .Select(x => new SelectListItem
                {
                    Text = $"{x.ActorName} {x.ActorSurname}",
                    Value = x.ActorId.ToString(),
                    Disabled = !x.ActorStatus
                })
                .ToList();

            ViewBag.CastMembers = castMembers ?? new List<MovieCastInputModel>();
        }
        [HttpGet]
        public IActionResult CreateMovie()
        {
            LoadMovieFormData();

            return View(new Movie());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult CreateMovie(Movie movie, List<MovieCastInputModel>? castMembers)
        {
            castMembers ??= new List<MovieCastInputModel>();

            var activeActorIds = _actorService.TGetActiveActors()
                .Select(x => x.ActorId)
                .ToHashSet();

            if (castMembers.GroupBy(x => x.ActorId).Any(x => x.Count() > 1))
            {
                ModelState.AddModelError(string.Empty, _localizer["MovieMsg_DuplicateActor"].Value);
            }

            if (castMembers.Any(x => !activeActorIds.Contains(x.ActorId)))
            {
                ModelState.AddModelError(string.Empty, _localizer["MovieMsg_ActorUnavailable"].Value);
            }

            if (!ModelState.IsValid)
            {
                LoadMovieFormData(castMembers);
                return View(movie);
            }

            movie.MovieActors = castMembers
                .OrderBy(x => x.CastOrder)
                .Select(x => new MovieActor
                {
                    ActorId = x.ActorId,
                    CharacterName = x.CharacterName?.Trim() ?? string.Empty,
                    CastOrder = x.CastOrder,
                    IsLeadingRole = x.IsLeadingRole
                })
                .ToList();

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
            var movie = _movieService.TGetById(id);

            if (movie == null)
                return NotFound();

            var castMembers = _movieActorService
                .TGetMovieActorsByMovieId(id)
                .Select(x => new MovieCastInputModel
                {
                    ActorId = x.ActorId,
                    CharacterName = x.CharacterName,
                    CastOrder = x.CastOrder,
                    IsLeadingRole = x.IsLeadingRole
                })
                .ToList();

            LoadUpdateFormData(castMembers);

            return View(movie);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult UpdateMovie(Movie movie, List<MovieCastInputModel>? castMembers)
        {
            castMembers ??= new List<MovieCastInputModel>();

            if (castMembers.GroupBy(x => x.ActorId).Any(x => x.Count() > 1))
            {
                ModelState.AddModelError(string.Empty, _localizer["MovieMsg_DuplicateActor"].Value);
            }

            if (!ModelState.IsValid)
            {
                LoadUpdateFormData(castMembers);
                return View(movie);
            }

            movie.MovieActors = castMembers
                .Select(x => new MovieActor
                {
                    ActorId = x.ActorId,
                    CharacterName = x.CharacterName?.Trim() ?? string.Empty,
                    CastOrder = x.CastOrder,
                    IsLeadingRole = x.IsLeadingRole
                })
                .ToList();

            try
            {
                _movieService.TUpdate(movie);

                return RedirectToAction("MovieList");
            }
            catch (FluentValidation.ValidationException ex)
            {
                ModelState.AddModelError(string.Empty, ex.Message);

                LoadUpdateFormData(castMembers);

                return View(movie);
            }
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

        public IActionResult MovieListPdf()
        {
            var values = _movieService.TGetAllMoviesWithGenres()
                .OrderBy(x => x.MovieTitle)
                .ToList();

            var pdf = MovieListPdfReport.Create(values, _localizer);

            return File(pdf, "application/pdf", $"film-listesi-{DateTime.Now:yyyy-MM-dd}.pdf");
        }
    }
}
