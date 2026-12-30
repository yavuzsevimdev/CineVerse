using CineVerse.EntityLayer.Entities;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IReviewDal : IGenericDal<Review>
    {
        List<Review> GetApprovedReviewsByMovieId(int movieId);

        List<Review> GetPendingReviews();

        List<Review> GetAllReviewsWithDetails();

        decimal? GetAverageRatingByMovieId(int movieId);

        int GetApprovedReviewCountByMovieId(int movieId);

        int GetPendingReviewCount();

        bool HasUserReviewedMovie(string appUserId, int movieId);

        Review? GetUserReviewByMovieId(string appUserId, int movieId);

        List<Review> GetReviewsWithMovieAndUser();

    }
}
