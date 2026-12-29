using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Reviews;
using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.PresentationLayer.Controllers
{
    public class ReviewsController : Controller
    {
        private readonly IReviewService _reviewService;
        private readonly IMovieService _movieService;
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;

        public ReviewsController(
            IReviewService reviewService,
            IMovieService movieService,
            UserManager<AppUser> userManager,
            SignInManager<AppUser> signInManager)
        {
            _reviewService = reviewService;
            _movieService = movieService;
            _userManager = userManager;
            _signInManager = signInManager;
        }

        [Authorize]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(
            CreateReviewViewModel model)
        {
            if (!ModelState.IsValid)
            {
                TempData["ReviewError"] =
                    string.Join(" ",
                        ModelState.Values
                            .SelectMany(x => x.Errors)
                            .Select(x => x.ErrorMessage)
                            .Where(x => !string.IsNullOrWhiteSpace(x)));

                return RedirectToMovie(model.ReturnUrl, model.MovieSlug);
            }

            // Giriş yapan Identity kullanıcısını al.
            var user = await _userManager.GetUserAsync(User);

            if (user == null)
            {
                TempData["ReviewError"] =
                    "Kullanıcı hesabı bulunamadı. Tekrar giriş yapınız.";

                return RedirectToAction("Login", "Account");
            }

            // Pasif kullanıcı yorum gönderemez.
            if (!user.AppUserStatus)
            {
                await _signInManager.SignOutAsync();

                TempData["ReviewError"] =
                    "Hesabınız aktif olmadığı için yorum gönderemezsiniz.";

                return RedirectToAction("Login", "Account");
            }

            // Film bilgisini slug üzerinden sunucuda doğrula.
            var movie = _movieService.TGetMovieWithDetails(
                model.MovieSlug);

            if (movie == null)
            {
                return NotFound();
            }

            var review = new Review
            {
                ReviewTitle = model.ReviewTitle,
                ReviewComment = model.ReviewComment,
                ReviewRating = model.ReviewRating,
                ReviewContainsSpoiler = model.ReviewContainsSpoiler,

                MovieId = movie.MovieId,

                // Kullanıcının kimliği formdan alınmıyor.
                AppUserId = user.Id
            };

            try
            {
                _reviewService.TInsert(review);

                TempData["ReviewSuccess"] =
                    "Yorumunuz başarıyla gönderildi. Admin onayından sonra yayınlanacaktır.";
            }
            catch (ValidationException ex)
            {
                TempData["ReviewError"] = ex.Message;
            }
            catch (DbUpdateException)
            {
                TempData["ReviewError"] =
                    "Yorumunuz kaydedilemedi. Bu film için daha önce yorum göndermiş olabilirsiniz.";
            }

            return RedirectToMovie(model.ReturnUrl, model.MovieSlug);
        }

        private IActionResult RedirectToMovie(
            string? returnUrl,
            string? movieSlug)
        {
            if (!string.IsNullOrWhiteSpace(returnUrl) &&
                Url.IsLocalUrl(returnUrl))
            {
                var target = returnUrl;

                if (!target.Contains('#'))
                    target += "#reviews";

                return LocalRedirect(target);
            }

            if (!string.IsNullOrWhiteSpace(movieSlug))
            {
                return RedirectToAction(
                    "Detail",
                    "Movies",
                    new { slug = movieSlug });
            }

            return RedirectToAction("Index", "Home");
        }
    }
}