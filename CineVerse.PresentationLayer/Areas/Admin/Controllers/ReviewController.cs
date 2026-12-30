using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Areas.Admin.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Localization;
using System.Globalization;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    [Authorize(Roles = "Admin")]
    public class ReviewController : Controller
    {
        private const int PageSize = 10;
        private readonly IReviewService _reviewService;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public ReviewController(IReviewService reviewService, IStringLocalizer<SharedResource> localizer)
        {
            _reviewService = reviewService;
            _localizer = localizer;
        }

        public IActionResult ReviewList(string? search, string? status, int? movieId, int? rating, bool spoilerOnly, string? sort, int page = 1)
        {
            var all = _reviewService.TGetReviewsWithMovieAndUser();

            var model = new ReviewListViewModel
            {
                Search = search?.Trim(),
                Status = status is "pending" or "published" or "removed" ? status : "all",
                MovieId = movieId,
                Rating = rating,
                SpoilerOnly = spoilerOnly,
                Sort = sort is "oldest" or "liked" or "rating" ? sort : "newest",
                TotalCount = all.Count,
                PendingCount = all.Count(IsPending),
                PublishedCount = all.Count(IsPublished),
                RemovedCount = all.Count(IsRemoved),
                Movies = all.Where(x => x.Movie != null)
                            .GroupBy(x => x.MovieId)
                            .Select(g => (g.Key, g.First().Movie.MovieTitle))
                            .OrderBy(x => x.MovieTitle)
                            .ToList(),
                Ratings = all.Select(x => x.ReviewRating).Distinct().OrderByDescending(x => x).ToList()
            };

            IEnumerable<Review> query = all;

            if (!string.IsNullOrEmpty(model.Search))
            {
                query = query.Where(x => Contains(x.ReviewTitle, model.Search)
                                      || Contains(x.ReviewComment, model.Search)
                                      || Contains(x.Movie?.MovieTitle, model.Search)
                                      || Contains(x.AppUser?.Name, model.Search)
                                      || Contains(x.AppUser?.UserName, model.Search));
            }

            if (movieId.HasValue) query = query.Where(x => x.MovieId == movieId);
            if (rating.HasValue) query = query.Where(x => x.ReviewRating == rating);
            if (spoilerOnly) query = query.Where(x => x.ReviewContainsSpoiler);

            query = model.Sort switch
            {
                "oldest" => query.OrderBy(x => x.ReviewDate),
                "liked" => query.OrderByDescending(x => x.ReviewLikeCount),
                "rating" => query.OrderByDescending(x => x.ReviewRating),
                _ => query.OrderByDescending(x => x.ReviewDate)
            };

            var filtered = query.ToList();

            if (model.Status is "all" or "pending")
            {
                model.PendingReviews = filtered.Where(IsPending).ToList();
            }

            if (model.Status != "pending")
            {
                var others = filtered.Where(x => model.Status switch
                {
                    "published" => IsPublished(x),
                    "removed" => IsRemoved(x),
                    _ => !IsPending(x)
                }).ToList();

                model.FilteredCount = others.Count;
                model.TotalPages = Math.Max(1, (int)Math.Ceiling(others.Count / (double)PageSize));
                model.Page = Math.Clamp(page, 1, model.TotalPages);
                model.Reviews = others.Skip((model.Page - 1) * PageSize).Take(PageSize).ToList();
            }

            return View(model);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult ApproveReview(int id, string? returnUrl)
        {
            return SetPublication(id, returnUrl, true, _localizer["Admin_Review_Approved"].Value);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult UnpublishReview(int id, string? returnUrl)
        {
            return SetPublication(id, returnUrl, false, _localizer["Admin_Review_Unpublished"].Value);
        }


        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult PublishReview(int id, string? returnUrl)
        {
            return SetPublication(id, returnUrl, true, _localizer["Admin_Review_Republished"].Value);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult DeleteReview(int id, string? returnUrl)
        {
            var review = _reviewService.TGetById(id);

            if (review == null)
            {
                return NotFound();
            }

            _reviewService.TDelete(review);
            TempData["SuccessMessage"] = _localizer["Admin_Review_Deleted"].Value;

            return Back(returnUrl);
        }

        private IActionResult SetPublication(int id, string? returnUrl, bool isPublished, string message)
        {
            if (_reviewService.TGetById(id) == null)
            {
                return NotFound();
            }

            _reviewService.TSetReviewPublication(id, isPublished);
            TempData["SuccessMessage"] = message;

            return Back(returnUrl);
        }

        private IActionResult Back(string? returnUrl)
        {
            return !string.IsNullOrEmpty(returnUrl) && Url.IsLocalUrl(returnUrl)
                ? LocalRedirect(returnUrl)
                : RedirectToAction(nameof(ReviewList));
        }


        private static bool IsPending(Review x)
        {
            return !x.ReviewIsApproved;
        }

        private static bool IsPublished(Review x)
        {
            return x.ReviewIsApproved && x.ReviewStatus;
        }
        private static bool IsRemoved(Review x)
        {
            return x.ReviewIsApproved && !x.ReviewStatus;
        }

        private static bool Contains(string? text, string term)
        {
            return text != null && CultureInfo.InvariantCulture.CompareInfo
                .IndexOf(Fold(text), Fold(term), CompareOptions.IgnoreNonSpace) >= 0;
        }

        private static string Fold(string value)
        {
            return value.ToLower(CultureInfo.GetCultureInfo("tr-TR")).Replace('ı', 'i');
        }
    }
}
