using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IReviewService : IGenericService<Review>
    {
        List<Review> TGetApprovedReviewsByMovieId(int movieId);

        List<Review> TGetPendingReviews();

        List<Review> TGetAllReviewsWithDetails();

        decimal? TGetAverageRatingByMovieId(int movieId);

        int TGetApprovedReviewCountByMovieId(int movieId);

        int TGetPendingReviewCount();

        Review? TGetUserReviewByMovieId(string appUserId, int movieId);

        List<Review> TGetReviewsWithMovieAndUser();

        void TSetReviewPublication(int reviewId, bool isPublished);
    }
}
