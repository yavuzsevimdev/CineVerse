using Microsoft.Extensions.Localization;
using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    [Authorize(Roles = "Admin")]
    public class ActorController : Controller
    {
        private readonly IActorService _actorService;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public ActorController(IActorService actorService, IStringLocalizer<SharedResource> localizer)
        {
            _localizer = localizer;
            _actorService = actorService;
        }

        public IActionResult ActorList()
        {
            var actors = _actorService.TGetActorsWithMovieActors();

            return View(actors);
        }

        [HttpGet]
        public IActionResult CreateActor()
        {
            Actor actor = new Actor();
            actor.ActorStatus = true;

            return View(actor);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult CreateActor(Actor actor)
        {
            PrepareOptionalFields(actor);

            if (!ModelState.IsValid)
            {
                return View(actor);
            }

            _actorService.TInsert(actor);

            TempData["SuccessMessage"] = _localizer["ActorMsg_Added"].Value;

            return RedirectToAction("ActorList");
        }

        [HttpGet]
        public IActionResult UpdateActor(int id)
        {
            var actor = GetActorWithMovies(id);

            if (actor == null)
            {
                return NotFound();
            }

            ViewBag.FilmCount = actor.MovieActors.Count;

            return View(actor);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult UpdateActor(Actor actor)
        {
            PrepareOptionalFields(actor);

            if (!ModelState.IsValid)
            {
                ViewBag.FilmCount = GetActorWithMovies(actor.ActorId)?.MovieActors.Count ?? 0;
                return View(actor);
            }

            var existing = _actorService.TGetById(actor.ActorId);
            if (existing == null) return NotFound();

            existing.ActorName = actor.ActorName;
            existing.ActorSurname = actor.ActorSurname;
            existing.ActorImageUrl = actor.ActorImageUrl;
            existing.ActorBiography = actor.ActorBiography;
            existing.ActorBirthDate = actor.ActorBirthDate;
            existing.ActorBirthPlace = actor.ActorBirthPlace;
            existing.ActorNationality = actor.ActorNationality;
            existing.ActorStatus = actor.ActorStatus;

            _actorService.TUpdate(existing);

            TempData["SuccessMessage"] = _localizer["ActorMsg_Updated"].Value;

            return RedirectToAction("ActorList");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult ChangeActorStatus(int id)
        {
            var actor = _actorService.TGetById(id);

            if (actor == null)
            {
                return NotFound();
            }

            actor.ActorStatus = !actor.ActorStatus;
            _actorService.TUpdate(actor);

            TempData["SuccessMessage"] = actor.ActorStatus ? _localizer["ActorMsg_Activated"].Value : _localizer["ActorMsg_Deactivated"].Value;

            return RedirectToAction("ActorList");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult DeleteActor(int id)
        {
            var actor = GetActorWithMovies(id);

            if (actor == null)
            {
                return NotFound();
            }

            if (actor.MovieActors.Any())
            {
                TempData["ErrorMessage"] = _localizer["ActorMsg_DeleteBlocked"].Value;
                return RedirectToAction("ActorList");
            }

            _actorService.TDelete(_actorService.TGetById(id));

            TempData["SuccessMessage"] = _localizer["ActorMsg_Deleted"].Value;

            return RedirectToAction("ActorList");
        }

        private Actor? GetActorWithMovies(int id)
        {
            return _actorService.TGetActorsWithMovieActors().FirstOrDefault(x => x.ActorId == id);
        }

        private void PrepareOptionalFields(Actor actor)
        {
            ModelState.Remove("ActorSurname");
            ModelState.Remove("ActorImageUrl");
            ModelState.Remove("ActorBiography");
            ModelState.Remove("ActorBirthPlace");
            ModelState.Remove("ActorNationality");

            actor.ActorSurname ??= "";
            actor.ActorImageUrl ??= "";
            actor.ActorBiography ??= "";
            actor.ActorBirthPlace ??= "";
            actor.ActorNationality ??= "";
        }
    }
}
