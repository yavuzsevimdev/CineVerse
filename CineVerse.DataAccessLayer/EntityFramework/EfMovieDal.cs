using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.DTOs;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfMovieDal : GenericRepository<Movie>, IMovieDal
    {
        private readonly CineverseContext _context;

        public EfMovieDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<Movie> GetAllMoviesWithGenres()
        {
            return _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .ToList();
        }

        public List<Movie> GetFeaturedMovies(int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Where(x => x.MovieStatus && x.MovieIsFeatured)
                .Include(x => x.Genre)
                .OrderByDescending(x => x.MovieViewCount)
                .ThenByDescending(x => x.MovieImdbRating)
                .Take(count)
                .ToList();
        }

        public List<Movie> GetTrendingMovies(int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .Where(x => x.MovieStatus && x.MovieIsTrending)
                .OrderByDescending(x => x.MovieViewCount)
                .Take(count)
                .ToList();
        }

        public List<Movie> GetTopRatedMovies(int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Where(x => x.MovieStatus)
                .Include(x => x.Genre)
                .OrderByDescending(x => x.MovieImdbRating)
                .ThenByDescending(x => x.MovieViewCount)
                .Take(Math.Clamp(count, 1, 8))
                .ToList();
        }

        public List<Movie> GetLatestMovies(int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .Where(x => x.MovieStatus)
                .OrderByDescending(x => x.MovieCreatedDate)
                .Take(count)
                .ToList();
        }

        public Movie? GetMovieWithDetails(int movieId)
        {
            return _context.Movies
                .AsNoTracking()
                .AsSplitQuery()
                .Include(x => x.Genre)
                .Include(x => x.MovieActors)
                    .ThenInclude(x => x.Actor)
                .Include(x => x.Reviews
                    .Where(r => r.ReviewIsApproved && r.ReviewStatus))
                    .ThenInclude(x => x.AppUser)
                .FirstOrDefault(x =>
                    x.MovieId == movieId && x.MovieStatus);
        }

        public List<Movie> GetSimilarMovies(int genreId, int excludedMovieId, int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .Where(x =>
                    x.MovieStatus &&
                    x.GenreId == genreId &&
                    x.MovieId != excludedMovieId)
                .OrderByDescending(x => x.MovieImdbRating)
                .ThenByDescending(x => x.MovieViewCount)
                .Take(count)
                .ToList();
        }

        public bool SlugExists(string slug, int? excludedMovieId = null)
        {
            var query = _context.Movies
                .AsNoTracking()
                .Where(x => x.MovieSlug == slug);

            if (excludedMovieId.HasValue)
            {
                query = query.Where(x =>
                    x.MovieId != excludedMovieId.Value);
            }

            return query.Any();
        }


        public (List<Movie> Movies, int TotalCount) SearchMovies(
            string? searchTerm,
            int? genreId,
            decimal? minImdbRating,
            decimal? maxImdbRating,
            int? releaseYear,
            string? sortBy,
            bool descending,
            int page,
            int pageSize)
        {
            page = Math.Max(1, page);
            pageSize = Math.Clamp(pageSize, 1, 50);

            IQueryable<Movie> query = _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .Where(x => x.MovieStatus);

            // Film adıyla arama
            if (!string.IsNullOrWhiteSpace(searchTerm))
            {
                searchTerm = searchTerm.Trim();

                query = query.Where(x =>
                    x.MovieTitle.Contains(searchTerm) ||
                    x.MovieOriginalTitle.Contains(searchTerm));
            }

            // Kategori filtresi
            if (genreId.HasValue)
            {
                query = query.Where(x => x.GenreId == genreId.Value);
            }

            // Minimum IMDb
            if (minImdbRating.HasValue)
            {
                query = query.Where(x =>
                    x.MovieImdbRating >= minImdbRating.Value);
            }

            // Maksimum IMDb
            if (maxImdbRating.HasValue)
            {
                query = query.Where(x =>
                    x.MovieImdbRating <= maxImdbRating.Value);
            }

            // Yayın yılı
            if (releaseYear.HasValue)
            {
                query = query.Where(x =>
                    x.MovieReleaseDate.Year == releaseYear.Value);
            }

            // Filtrelenmiş toplam kayıt sayısı
            var totalCount = query.Count();

            // Dinamik sıralama
            IOrderedQueryable<Movie> orderedQuery =
                sortBy?.Trim().ToLowerInvariant() switch
                {
                    "title" => descending
                        ? query.OrderByDescending(x => x.MovieTitle)
                        : query.OrderBy(x => x.MovieTitle),

                    "rating" => descending
                        ? query.OrderByDescending(x => x.MovieImdbRating)
                        : query.OrderBy(x => x.MovieImdbRating),

                    "views" => descending
                        ? query.OrderByDescending(x => x.MovieViewCount)
                        : query.OrderBy(x => x.MovieViewCount),

                    "created" => descending
                        ? query.OrderByDescending(x => x.MovieCreatedDate)
                        : query.OrderBy(x => x.MovieCreatedDate),

                    _ => descending
                        ? query.OrderByDescending(x => x.MovieReleaseDate)
                        : query.OrderBy(x => x.MovieReleaseDate)
                };

            // Sayfalama sırasında kayıt sırasını kararlı tutma
            orderedQuery = orderedQuery.ThenBy(x => x.MovieId);

            var skip = (int)Math.Min(
                ((long)page - 1) * pageSize,
                int.MaxValue);

            var movies = orderedQuery
                .Skip(skip)
                .Take(pageSize)
                .ToList();

            return (movies, totalCount);
        }

        public List<Movie> GetMostViewedMovies(int count)
        {
            return _context.Movies
                .AsNoTracking()
                .Where(x => x.MovieStatus)
                .Include(x => x.Genre)
                .OrderByDescending(x => x.MovieViewCount)
                .ThenByDescending(x => x.MovieImdbRating)
                .Take(Math.Clamp(count, 1, 10))
                .ToList();
        }

        public List<Movie> GetActiveMoviesForFilters()
        {
            return _context.Movies
                .AsNoTracking()
                .Where(x => x.MovieStatus)
                .ToList();
        }

        public (List<Movie> Movies, int TotalCount) SearchMovies(
    MovieFilterParameters filters)
        {
            IQueryable<Movie> query = _context.Movies
                .AsNoTracking()
                .Include(x => x.Genre)
                .Where(x => x.MovieStatus);

            // 1. Search
            if (!string.IsNullOrWhiteSpace(filters.Search))
            {
                var searchTerm = filters.Search.Trim();

                query = query.Where(x =>
                    x.MovieTitle.Contains(searchTerm) ||
                    x.MovieOriginalTitle.Contains(searchTerm) ||
                    (x.Genre != null &&
                     x.Genre.GenreTitle.Contains(searchTerm)));
            }

            // 2. Tekli genre filtresi (Genre Navigation)
            if (filters.GenreId.HasValue)
            {
                query = query.Where(x =>
                    x.GenreId == filters.GenreId.Value);
            }

            // 3. Çoklu genre filtresi
            var selectedGenres = filters.Genres
                .Distinct()
                .ToList();

            if (selectedGenres.Any())
            {
                query = query.Where(x =>
                    x.GenreId.HasValue &&
                    selectedGenres.Contains(x.GenreId.Value));
            }

            // 4. Release Year
            if (filters.MinYear.HasValue)
            {
                query = query.Where(x =>
                    x.MovieReleaseDate.Year >= filters.MinYear.Value);
            }

            if (filters.MaxYear.HasValue)
            {
                query = query.Where(x =>
                    x.MovieReleaseDate.Year <= filters.MaxYear.Value);
            }

            // 5. IMDb Rating
            if (filters.MinRating.HasValue)
            {
                query = query.Where(x =>
                    x.MovieImdbRating >= filters.MinRating.Value);
            }

            // 6. Duration
            var durations = filters.Duration
                .Distinct()
                .ToList();

            if (durations.Any())
            {
                var under90 = durations.Contains("under-90");
                var from90To120 = durations.Contains("90-120");
                var from120To150 = durations.Contains("120-150");
                var over150 = durations.Contains("over-150");

                query = query.Where(x =>
                    (under90 && x.MovieDuration < 90) ||

                    (from90To120 &&
                     x.MovieDuration >= 90 &&
                     x.MovieDuration < 120) ||

                    (from120To150 &&
                     x.MovieDuration >= 120 &&
                     x.MovieDuration <= 150) ||

                    (over150 && x.MovieDuration > 150));
            }

            // 7. Country
            var countries = filters.Country
                .Where(x => !string.IsNullOrWhiteSpace(x))
                .Distinct()
                .ToList();

            if (countries.Any())
            {
                query = query.Where(
                    BuildContainsAnyExpression(
                        x => x.MovieCountry,
                        countries));
            }

            // 8. Language
            var languages = filters.Language
                .Where(x => !string.IsNullOrWhiteSpace(x))
                .Distinct()
                .ToList();

            if (languages.Any())
            {
                query = query.Where(
                    BuildContainsAnyExpression(
                        x => x.MovieLanguage,
                        languages));
            }

            // 9. Age Rating
            var ageRatings = filters.AgeRating
                .Distinct()
                .ToList();

            if (ageRatings.Any())
            {
                query = query.Where(x =>
                    ageRatings.Contains(x.MovieAgeRating));
            }

            // 10. Video Quality
            var qualities = filters.Quality
                .Distinct()
                .ToList();

            if (qualities.Any())
            {
                query = query.Where(x =>
                    qualities.Contains(x.MovieQuality));
            }

            // 11. Total Count
            var totalCount = query.Count();

            // 12. Sorting
            IOrderedQueryable<Movie> orderedQuery =
                filters.SortBy?.Trim().ToLowerInvariant() switch
                {
                    "popular" or "views" =>
                        query.OrderByDescending(x => x.MovieViewCount),

                    "rating" or "top-rated" =>
                        query.OrderByDescending(x => x.MovieImdbRating),

                    "newest" =>
                        query.OrderByDescending(x => x.MovieReleaseDate),

                    "oldest" =>
                        query.OrderBy(x => x.MovieReleaseDate),

                    "title-asc" =>
                        query.OrderBy(x => x.MovieTitle),

                    "title-desc" =>
                        query.OrderByDescending(x => x.MovieTitle),

                    "duration-asc" =>
                        query.OrderBy(x => x.MovieDuration),

                    "duration-desc" =>
                        query.OrderByDescending(x => x.MovieDuration),

                    _ => query.OrderByDescending(x => x.MovieViewCount)
                };

            // 13. Stable ordering
            orderedQuery = orderedQuery.ThenBy(x => x.MovieId);

            // 14. Pagination
            var page = Math.Max(1, filters.Page);
            var pageSize = Math.Clamp(filters.PageSize, 1, 50);

            var skip = (int)Math.Min(
                ((long)page - 1) * pageSize,
                int.MaxValue);

            var movies = orderedQuery
                .Skip(skip)
                .Take(pageSize)
                .ToList();

            return (movies, totalCount);
        }

        private static Expression<Func<Movie, bool>>
    BuildContainsAnyExpression(
        Expression<Func<Movie, string>> selector,
        List<string> values)
        {
            var parameter = selector.Parameters[0];
            var member = selector.Body;

            Expression? combined = null;

            var containsMethod = typeof(string).GetMethod(
                nameof(string.Contains),
                new[] { typeof(string) })!;

            foreach (var value in values)
            {
                if (string.IsNullOrWhiteSpace(value))
                    continue;

                var containsExpression = Expression.Call(
                    member,
                    containsMethod,
                    Expression.Constant(value.Trim()));

                combined = combined == null
                    ? containsExpression
                    : Expression.OrElse(combined, containsExpression);
            }

            if (combined == null)
            {
                return Expression.Lambda<Func<Movie, bool>>(
                    Expression.Constant(true),
                    parameter);
            }

            var notNull = Expression.NotEqual(
                member,
                Expression.Constant(null, typeof(string)));

            var body = Expression.AndAlso(notNull, combined);

            return Expression.Lambda<Func<Movie, bool>>(
                body,
                parameter);
        }

        public Movie? GetMovieWithDetails(string slug)
        {
            return _context.Movies
                .AsNoTracking()
                .AsSplitQuery()
                .Include(x => x.Genre)
                .Include(x => x.MovieActors)
                    .ThenInclude(x => x.Actor)
                .Include(x => x.Reviews
                    .Where(r => r.ReviewIsApproved && r.ReviewStatus))
                    .ThenInclude(x => x.AppUser)
                .FirstOrDefault(x =>
                    x.MovieSlug == slug &&
                    x.MovieStatus);
        }

        public Movie? GetMovieForUpdate(int movieId)
        {
            return _context.Movies.Include(x => x.MovieActors).FirstOrDefault(x => x.MovieId == movieId);
        }
    }
}
