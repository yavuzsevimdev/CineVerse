
using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class ReviewManager : GenericService<Review>, IReviewService
    {
        private readonly IReviewDal _reviewDal;
        private readonly IAppUserDal _appUserDal;
        private readonly IMovieDal _movieDal;
        private readonly IValidator<Review> _validator;
        private readonly IStringLocalizer<BusinessMessages> _localizer;

        public ReviewManager(IReviewDal reviewDal, IAppUserDal appUserDal, IMovieDal movieDal, IValidator<Review> validator, IStringLocalizer<BusinessMessages> localizer) : base(reviewDal)
        {
            _reviewDal = reviewDal;
            _appUserDal = appUserDal;
            _movieDal = movieDal;
            _validator = validator;
            _localizer = localizer;
        }

        // Onaylanmış yorumlar
        public List<Review> TGetApprovedReviewsByMovieId(int movieId)
        {
            return _reviewDal.GetApprovedReviewsByMovieId(movieId);
        }

        // Onay bekleyen yorumlar
        public List<Review> TGetPendingReviews()
        {
            return _reviewDal.GetPendingReviews();
        }

        // Admin: Bütün yorumlar
        public List<Review> TGetAllReviewsWithDetails()
        {
            return _reviewDal.GetAllReviewsWithDetails();
        }

        // Ortalama kullanıcı puanı
        public decimal? TGetAverageRatingByMovieId(int movieId)
        {
            return _reviewDal.GetAverageRatingByMovieId(movieId);
        }

        // Onaylanmış yorum sayısı
        public int TGetApprovedReviewCountByMovieId(int movieId)
        {
            return _reviewDal.GetApprovedReviewCountByMovieId(movieId);
        }

        // Bekleyen yorum sayısı
        public int TGetPendingReviewCount()
        {
            return _reviewDal.GetPendingReviewCount();
        }

        public override void TInsert(Review entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            entity.ReviewTitle = entity.ReviewTitle?.Trim() ?? string.Empty;
            entity.ReviewComment = entity.ReviewComment?.Trim() ?? string.Empty;

            _validator.ValidateAndThrow(entity);

            // Kullanıcı kontrolü
            var appUser = _appUserDal.GetById(entity.AppUserId);

            if (appUser == null)
            {
                throw new ValidationException(
                    _localizer["Review_UserNotFound"].Value);
            }

            if (!appUser.AppUserStatus)
            {
                throw new ValidationException(
                    _localizer["Review_UserInactive"].Value);
            }

            // Film kontrolü
            var movie = _movieDal.GetById(entity.MovieId);

            if (movie == null || !movie.MovieStatus)
            {
                throw new ValidationException(
                    _localizer["Review_MovieNotFoundOrInactive"].Value);
            }

            // Aynı filme ikinci yorum kontrolü
            if (_reviewDal.HasUserReviewedMovie(
                entity.AppUserId,
                entity.MovieId))
            {
                throw new ValidationException(
                    _localizer["Review_AlreadyExists"].Value);
            }

            // Sistem tarafından yönetilen alanlar
            entity.ReviewDate = DateTime.UtcNow;
            entity.ReviewIsApproved = false;
            entity.ReviewStatus = true;
            entity.ReviewLikeCount = 0;

            base.TInsert(entity);
        }

        public override void TUpdate(Review entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            if (entity.ReviewId <= 0)
            {
                throw new ValidationException(
                    _localizer["Review_NotFound"].Value);
            }

            var existingReview = _reviewDal.GetById(entity.ReviewId);

            if (existingReview == null)
            {
                throw new ValidationException(
                    _localizer["Review_NotFound"].Value);
            }

            existingReview.ReviewTitle =
                entity.ReviewTitle?.Trim() ?? string.Empty;

            existingReview.ReviewComment =
                entity.ReviewComment?.Trim() ?? string.Empty;

            existingReview.ReviewRating = entity.ReviewRating;

            existingReview.ReviewContainsSpoiler =
                entity.ReviewContainsSpoiler;

            _validator.ValidateAndThrow(existingReview);

            // Düzenlenen yorum yeniden onaya gönderilir.
            existingReview.ReviewIsApproved = false;

            _reviewDal.Update(existingReview);
        }

        public override void TDelete(Review entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            if (entity.ReviewId <= 0)
            {
                throw new ValidationException(
                    _localizer["Review_NotFound"].Value);
            }

            var existingReview = _reviewDal.GetById(entity.ReviewId);

            if (existingReview == null)
            {
                throw new ValidationException(
                    _localizer["Review_NotFound"].Value);
            }

            base.TDelete(existingReview);
        }


        public Review? TGetUserReviewByMovieId(string appUserId, int movieId)
        {
            if (string.IsNullOrWhiteSpace(appUserId) || movieId <= 0)
                return null;

            return _reviewDal.GetUserReviewByMovieId(appUserId, movieId);
        }

        public List<Review> TGetReviewsWithMovieAndUser()
        {
            return _reviewDal.GetReviewsWithMovieAndUser();
        }

        public void TSetReviewPublication(int reviewId, bool isPublished)
        {
            var review = _reviewDal.GetById(reviewId)
                ?? throw new ValidationException(_localizer["Review_NotFound"].Value);

            review.ReviewIsApproved = true;
            review.ReviewStatus = isPublished;

            _reviewDal.Update(review);
        }
    }
}
