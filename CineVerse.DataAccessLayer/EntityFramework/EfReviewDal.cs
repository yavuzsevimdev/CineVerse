using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfReviewDal : GenericRepository<Review>, IReviewDal
    {
        private readonly CineverseContext _context;

        public EfReviewDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<Review> GetApprovedReviewsByMovieId(int movieId)
        {
            return _context.Reviews
                .AsNoTracking()
                .Include(x => x.AppUser)
                .Where(x =>
                    x.MovieId == movieId &&
                    x.ReviewIsApproved &&
                    x.ReviewStatus)
                .OrderByDescending(x => x.ReviewDate)
                .ToList();
        }

        public List<Review> GetPendingReviews()
        {
            return _context.Reviews
                .AsNoTracking()
                .Include(x => x.AppUser)
                .Include(x => x.Movie)
                .Where(x => !x.ReviewIsApproved && x.ReviewStatus)
                .OrderByDescending(x => x.ReviewDate)
                .ToList();
        }

        public List<Review> GetAllReviewsWithDetails()
        {
            return _context.Reviews
                .AsNoTracking()
                .Include(x => x.AppUser)
                .Include(x => x.Movie)
                .OrderByDescending(x => x.ReviewDate)
                .ToList();
        }

        public decimal? GetAverageRatingByMovieId(int movieId)
        {
            return _context.Reviews
                .Where(x =>
                    x.MovieId == movieId &&
                    x.ReviewIsApproved &&
                    x.ReviewStatus)
                .Select(x => (decimal?)x.ReviewRating)
                .Average();
        }

        public int GetApprovedReviewCountByMovieId(int movieId)
        {
            return _context.Reviews
                .Count(x =>
                    x.MovieId == movieId &&
                    x.ReviewIsApproved &&
                    x.ReviewStatus);
        }

        public int GetPendingReviewCount()
        {
            return _context.Reviews.Count(x => !x.ReviewIsApproved && x.ReviewStatus);
        }


        public bool HasUserReviewedMovie(string appUserId, int movieId)
        {
            return _context.Reviews.Any(x => x.AppUserId == appUserId && x.MovieId == movieId);
        }

        public Review? GetUserReviewByMovieId(string appUserId, int movieId)
        {
            return _context.Reviews
                .AsNoTracking()
                .FirstOrDefault(x =>
                    x.AppUserId == appUserId &&
                    x.MovieId == movieId);
        }


        public List<Review> GetReviewsWithMovieAndUser() =>
            _context.Set<Review>()
            .AsNoTracking()
            .Include(x => x.Movie)
            .Include(x => x.AppUser)
            .ToList();

    }
}
