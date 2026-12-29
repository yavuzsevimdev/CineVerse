using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents
{
    public class _MoviesDetailSummary : ViewComponent
    {
        private readonly IReviewService _reviewService;
        private readonly UserManager<AppUser> _userManager;

        public _MoviesDetailSummary(
            IReviewService reviewService,
            UserManager<AppUser> userManager)
        {
            _reviewService = reviewService;
            _userManager = userManager;
        }

        public async Task<IViewComponentResult> InvokeAsync(
            MovieDetailViewModel model)
        {
            if (model?.Movie == null)
                return Content(string.Empty);

            var movie = model.Movie;

            var isAuthenticated =
                HttpContext.User.Identity?.IsAuthenticated == true;

            AppUser? currentUser = null;

            Review? currentUserReview = null;

            if (isAuthenticated)
            {
                currentUser =
                    await _userManager.GetUserAsync(HttpContext.User);

                if (currentUser != null)
                {
                    currentUserReview =
                        _reviewService.TGetUserReviewByMovieId(
                            currentUser.Id,
                            movie.MovieId);
                }
            }

            var approvedReviews =
                _reviewService.TGetApprovedReviewsByMovieId(
                    movie.MovieId);

            var viewModel = new MovieDetailSummaryViewModel
            {
                Movie = movie,

                IsAuthenticated =
                    isAuthenticated && currentUser != null &&
                    currentUser.AppUserStatus,

                CurrentUserReview = currentUserReview,

                ApprovedReviews = approvedReviews,

                CommunityAverageRating =
                    _reviewService.TGetAverageRatingByMovieId(
                        movie.MovieId),

                ApprovedReviewCount =
                    _reviewService.TGetApprovedReviewCountByMovieId(
                        movie.MovieId)
            };

            return View(viewModel);
        }
    }
}