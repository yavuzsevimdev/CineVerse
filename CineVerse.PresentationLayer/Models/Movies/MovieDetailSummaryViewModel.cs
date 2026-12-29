using CineVerse.EntityLayer.Entities;

namespace CineVerse.PresentationLayer.Models.Movies
{
    public class MovieDetailSummaryViewModel
    {
        public Movie Movie { get; set; } = null!;

        public bool IsAuthenticated { get; set; }

        public Review? CurrentUserReview { get; set; }

        public List<Review> ApprovedReviews { get; set; } = new();

        public decimal? CommunityAverageRating { get; set; }

        public int ApprovedReviewCount { get; set; }
    }
}