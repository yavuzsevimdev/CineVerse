using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    [Authorize(Roles = "Admin")]
    public class DashboardController : Controller
    {
        private readonly IMovieService _movieService;
        private readonly IGenreService _genreService;
        private readonly IActorService _actorService;
        private readonly IReviewService _reviewService;
        private readonly UserManager<AppUser> _userManager;

        public DashboardController(IMovieService movieService, IGenreService genreService, IActorService actorService, IReviewService reviewService, UserManager<AppUser> userManager)
        {
            _movieService = movieService;
            _genreService = genreService;
            _actorService = actorService;
            _reviewService = reviewService;
            _userManager = userManager;
        }

        public IActionResult Index()
        {
            var movies = _movieService.TGetAll();
            var genres = _genreService.TGetAll();
            var reviews = _reviewService.TGetAll();

            // Sayılar
            ViewBag.MovieCount = movies.Count;
            ViewBag.GenreCount = genres.Count;
            ViewBag.ActorCount = _actorService.TGetAll().Count;
            ViewBag.UserCount = _userManager.Users.Count();
            ViewBag.ReviewCount = reviews.Count;
            ViewBag.PendingCount = reviews.Count(x => !x.ReviewIsApproved);
            ViewBag.PublishedCount = reviews.Count(x => x.ReviewIsApproved && x.ReviewStatus);
            ViewBag.RemovedCount = reviews.Count(x => x.ReviewIsApproved && !x.ReviewStatus);
            ViewBag.AverageImdb = movies.Any() ? movies.Average(x => x.MovieImdbRating) : 0;

            // En yüksek puanlı film
            ViewBag.TopMovie = movies.OrderByDescending(x => x.MovieImdbRating).FirstOrDefault();

            // En çok yorum alan film
            var mostReviewed = reviews.GroupBy(x => x.MovieId)
                .OrderByDescending(x => x.Count())
                .FirstOrDefault();

            ViewBag.MostReviewedMovie = movies.FirstOrDefault(x => x.MovieId == mostReviewed?.Key);
            ViewBag.MostReviewedCount = mostReviewed?.Count() ?? 0;

            // Grafik 1: Kategorilere göre film sayısı
            var genreCounts = new Dictionary<string, int>();

            foreach (var genre in genres)
            {
                genreCounts[genre.GenreTitle] = movies.Count(x => x.GenreId == genre.GenreId);
            }

            ViewBag.GenreCounts = genreCounts.OrderByDescending(x => x.Value).ToList();

            // Grafik 2 yorum durumlarını kullanır (yukarıdaki sayılar).

            // Grafik 3: Yorum puanlarının dağılımı
            var ratingCounts = new Dictionary<int, int>();

            for (var i = 1; i <= 10; i++)
            {
                ratingCounts[i] = reviews.Count(x => x.ReviewRating == i);
            }

            ViewBag.RatingCounts = ratingCounts;

            // Son eklenen filmler
            var values = movies.OrderByDescending(x => x.MovieCreatedDate).Take(5).ToList();

            return View(values);
        }
    }
}
