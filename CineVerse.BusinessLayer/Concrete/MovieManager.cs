using CineVerse.BusinessLayer.Abstract;
using CineVerse.BusinessLayer.Helpers;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.DTOs;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class MovieManager : GenericService<Movie>, IMovieService
    {
        private readonly IMovieDal _movieDal;
        private readonly IGenreDal _genreDal;
        private readonly IValidator<Movie> _validator;
        private readonly IStringLocalizer<BusinessMessages> _localizer;
        private readonly IActorDal _actorDal;

        public MovieManager(IMovieDal movieDal, IGenreDal genreDal, IValidator<Movie> validator, IStringLocalizer<BusinessMessages> localizer, IActorDal actorDal) : base(movieDal)
        {
            _movieDal = movieDal;
            _genreDal = genreDal;
            _validator = validator;
            _localizer = localizer;
            _actorDal = actorDal;
        }

        public List<Movie> TGetAllMoviesWithGenres()
        {
            return _movieDal.GetAllMoviesWithGenres();
        }

        public List<Movie> TGetFeaturedMovies(int count)
        {
            return _movieDal.GetFeaturedMovies(count);
        }

        public List<Movie> TGetTrendingMovies(int count)
        {
            return _movieDal.GetTrendingMovies(count);
        }

        public List<Movie> TGetTopRatedMovies(int count)
        {
            return _movieDal.GetTopRatedMovies(count);
        }

        public List<Movie> TGetLatestMovies(int count)
        {
            return _movieDal.GetLatestMovies(count);
        }

        public Movie? TGetMovieWithDetails(int movieId)
        {
            return _movieDal.GetMovieWithDetails(movieId);
        }

        public Movie? TGetMovieWithDetails(string slug)
        {
            if (string.IsNullOrWhiteSpace(slug))
                return null;

            return _movieDal.GetMovieWithDetails(slug.Trim());
        }

        public List<Movie> TGetSimilarMovies(int genreId, int excludedMovieId, int count)
        {
            return _movieDal.GetSimilarMovies(genreId, excludedMovieId, count);
        }

        public override void TInsert(Movie entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            NormalizeMovie(entity);

            _validator.ValidateAndThrow(entity);

            ValidateGenre(entity.GenreId);

            entity.MovieSlug = GenerateUniqueSlug(entity.MovieTitle);

            entity.MovieCreatedDate = DateTime.UtcNow;

            base.TInsert(entity);
        }



        public override void TUpdate(Movie entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            var existingMovie = _movieDal.GetMovieForUpdate(entity.MovieId);

            if (existingMovie == null)
            {
                throw new ValidationException(_localizer["Movie_NotFound"].Value);
            }

            NormalizeMovie(entity);
            _validator.ValidateAndThrow(entity);
            ValidateGenre(entity.GenreId);

            var incomingCast = entity.MovieActors ?? new List<MovieActor>();

            if (incomingCast.GroupBy(x => x.ActorId).Any(x => x.Count() > 1))
            {
                throw new ValidationException(_localizer["Movie_DuplicateCastActor"].Value);
            }

            var existingActorIds = existingMovie.MovieActors.Select(x => x.ActorId).ToHashSet();

            foreach (var cast in incomingCast)
            {
                var actor = _actorDal.GetById(cast.ActorId);

                if (actor == null)
                {
                    throw new ValidationException(_localizer["Movie_SelectedActorNotFound"].Value);
                }

                if (!actor.ActorStatus && !existingActorIds.Contains(cast.ActorId))
                {
                    throw new ValidationException(_localizer["Movie_NewActorsMustBeActive"].Value);
                }

                if (cast.CastOrder < 0)
                {
                    throw new ValidationException(_localizer["Movie_CastOrderNegative"].Value);
                }

                cast.CharacterName = cast.CharacterName?.Trim() ?? string.Empty;
            }

            entity.MovieSlug = GenerateUniqueSlug(entity.MovieTitle, entity.MovieId);

            existingMovie.MovieTitle = entity.MovieTitle;
            existingMovie.MovieOriginalTitle = entity.MovieOriginalTitle;
            existingMovie.MovieSlug = entity.MovieSlug;
            existingMovie.MovieDescription = entity.MovieDescription;
            existingMovie.MovieTagline = entity.MovieTagline;

            existingMovie.MoviePosterUrl = entity.MoviePosterUrl;
            existingMovie.MovieCoverImageUrl = entity.MovieCoverImageUrl;
            existingMovie.MovieTrailerUrl = entity.MovieTrailerUrl;
            existingMovie.MovieVideoUrl = entity.MovieVideoUrl;

            existingMovie.MovieReleaseDate = entity.MovieReleaseDate;
            existingMovie.MovieDuration = entity.MovieDuration;
            existingMovie.MovieImdbRating = entity.MovieImdbRating;
            existingMovie.MovieAgeRating = entity.MovieAgeRating;
            existingMovie.MovieQuality = entity.MovieQuality;
            existingMovie.MovieLanguage = entity.MovieLanguage;
            existingMovie.MovieCountry = entity.MovieCountry;

            existingMovie.MovieBudget = entity.MovieBudget;
            existingMovie.MovieBoxOffice = entity.MovieBoxOffice;

            existingMovie.MovieIsFeatured = entity.MovieIsFeatured;
            existingMovie.MovieIsTrending = entity.MovieIsTrending;
            existingMovie.MovieStatus = entity.MovieStatus;
            existingMovie.GenreId = entity.GenreId;


            var incomingByActorId = incomingCast.ToDictionary(x => x.ActorId);

            foreach (var existingMapping in existingMovie.MovieActors.ToList())
            {
                if (incomingByActorId.TryGetValue(existingMapping.ActorId, out var incomingMapping))
                {
                    existingMapping.CharacterName = incomingMapping.CharacterName;
                    existingMapping.CastOrder = incomingMapping.CastOrder;
                    existingMapping.IsLeadingRole = incomingMapping.IsLeadingRole;

                    incomingByActorId.Remove(existingMapping.ActorId);
                }
                else
                {
                    existingMovie.MovieActors.Remove(existingMapping);
                }
            }

            foreach (var newMapping in incomingByActorId.Values)
            {
                existingMovie.MovieActors.Add(new MovieActor
                {
                    MovieId = existingMovie.MovieId,
                    ActorId = newMapping.ActorId,
                    CharacterName = newMapping.CharacterName,
                    CastOrder = newMapping.CastOrder,
                    IsLeadingRole = newMapping.IsLeadingRole
                });
            }

            base.TUpdate(existingMovie);
        }



        public override void TDelete(Movie entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            var existingMovie = _movieDal.GetById(entity.MovieId);

            if (existingMovie == null)
            {
                throw new ValidationException(_localizer["Movie_NotFound"].Value);
            }

            base.TDelete(existingMovie);
        }

        public (List<Movie> Movies, int TotalCount) TSearchMovies(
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
            if (minImdbRating.HasValue && (minImdbRating < 0 || minImdbRating > 10))
            {
                throw new ValidationException(_localizer["Movie_SearchImdbRangeInvalid"].Value);
            }

            if (maxImdbRating.HasValue && (maxImdbRating < 0 || maxImdbRating > 10))
            {
                throw new ValidationException(_localizer["Movie_SearchImdbRangeInvalid"].Value);
            }

            if (minImdbRating.HasValue && maxImdbRating.HasValue && minImdbRating > maxImdbRating)
            {
                throw new ValidationException(_localizer["Movie_SearchRatingRangeInvalid"].Value);
            }

            return _movieDal.SearchMovies(
                searchTerm,
                genreId,
                minImdbRating,
                maxImdbRating,
                releaseYear,
                sortBy,
                descending,
                page,
                pageSize);
        }

        private void NormalizeMovie(Movie entity)
        {
            entity.MovieTitle = entity.MovieTitle?.Trim() ?? string.Empty;

            entity.MovieOriginalTitle = entity.MovieOriginalTitle?.Trim() ?? string.Empty;

            entity.MovieDescription = entity.MovieDescription?.Trim() ?? string.Empty;

            entity.MovieTagline = entity.MovieTagline?.Trim() ?? string.Empty;
        }

        private void ValidateGenre(int? genreId)
        {
            if (genreId.HasValue &&
                _genreDal.GetById(genreId.Value) == null)
            {
                throw new ValidationException(
                    _localizer["Movie_GenreNotFound"].Value);
            }
        }

        private string GenerateUniqueSlug(string title, int? excludedMovieId = null)
        {
            var baseSlug = SlugHelper.GenerateSlug(title);

            if (string.IsNullOrWhiteSpace(baseSlug))
            {
                throw new ValidationException(
                    _localizer["Movie_SlugCannotBeGenerated"].Value);
            }

            var slug = baseSlug;
            var suffix = 2;

            while (_movieDal.SlugExists(slug, excludedMovieId))
            {
                slug = $"{baseSlug}-{suffix}";
                suffix++;
            }

            return slug;
        }

        public List<Movie> TGetMostViewedMovies(int count)
        {
            return _movieDal.GetMostViewedMovies(count);
        }

        public List<Movie> TGetActiveMoviesForFilters()
        {
            return _movieDal.GetActiveMoviesForFilters();
        }

        public (List<Movie> Movies, int TotalCount) TSearchMovies(MovieFilterParameters filters)
        {
            ArgumentNullException.ThrowIfNull(filters);

            filters.Page = Math.Max(1, filters.Page);
            filters.PageSize = Math.Clamp(filters.PageSize, 1, 50);

            if (filters.MinYear.HasValue &&
                filters.MaxYear.HasValue &&
                filters.MinYear > filters.MaxYear)
            {
                throw new ValidationException(
                    _localizer["Movie_SearchYearRangeInvalid"].Value);
            }

            if (filters.MinRating.HasValue &&
                (filters.MinRating < 0 || filters.MinRating > 10))
            {
                throw new ValidationException(
                    _localizer["Movie_SearchImdbRangeInvalid"].Value);
            }

            return _movieDal.SearchMovies(filters);
        }
    }
}
