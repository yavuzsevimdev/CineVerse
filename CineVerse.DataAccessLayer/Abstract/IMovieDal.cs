
using CineVerse.EntityLayer.DTOs;
using CineVerse.EntityLayer.Entities;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IMovieDal : IGenericDal<Movie>
    {
        List<Movie> GetAllMoviesWithGenres();

        List<Movie> GetFeaturedMovies(int count);

        List<Movie> GetTrendingMovies(int count);

        List<Movie> GetTopRatedMovies(int count);

        List<Movie> GetLatestMovies(int count);

        Movie? GetMovieWithDetails(int movieId);
        Movie? GetMovieWithDetails(string slug);

        List<Movie> GetSimilarMovies(int genreId, int excludedMovieId, int count);

        bool SlugExists(string slug, int? excludedMovieId = null);
        (List<Movie> Movies, int TotalCount) SearchMovies(string? searchTerm, int? genreId, decimal? minImdbRating, decimal? maxImdbRating, int? releaseYear, string? sortBy, bool descending, int page, int pageSize);

        List<Movie> GetMostViewedMovies(int count);

        List<Movie> GetActiveMoviesForFilters();

        (List<Movie> Movies, int TotalCount) SearchMovies(MovieFilterParameters filters);

        Movie? GetMovieForUpdate(int movieId);
    }
}
