using CineVerse.EntityLayer.DTOs;
using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IMovieService : IGenericService<Movie>
    {
        List<Movie> TGetAllMoviesWithGenres();
        List<Movie> TGetFeaturedMovies(int count);
        List<Movie> TGetTrendingMovies(int count);
        List<Movie> TGetTopRatedMovies(int count);
        List<Movie> TGetLatestMovies(int count);
        Movie? TGetMovieWithDetails(int movieId);
        Movie? TGetMovieWithDetails(string slug);
        List<Movie> TGetSimilarMovies(int genreId, int excludedMovieId, int count);
        (List<Movie> Movies, int TotalCount) TSearchMovies(
    string? searchTerm,
    int? genreId,
    decimal? minImdbRating,
    decimal? maxImdbRating,
    int? releaseYear,
    string? sortBy,
    bool descending,
    int page,
    int pageSize);
        List<Movie> TGetMostViewedMovies(int count);

        List<Movie> TGetActiveMoviesForFilters();

        (List<Movie> Movies, int TotalCount) TSearchMovies(MovieFilterParameters filters);
    }
}
