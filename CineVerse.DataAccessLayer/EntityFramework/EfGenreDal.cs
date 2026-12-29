using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfGenreDal : GenericRepository<Genre>, IGenreDal
    {
        private readonly CineverseContext _context;

        public EfGenreDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<Genre> GetActiveGenres()
        {
            return _context.Genres
                .AsNoTracking()
                .Where(x => x.GenreStatus)
                .Include(genre => genre.Movies.Where(movie => movie.MovieStatus))
                .OrderBy(x => x.GenreTitle)
                .ToList();
        }

        public List<Genre> GetPopularGenres(int count)
        {
            return _context.Genres
                .AsNoTracking()
                .Where(x => x.GenreStatus)
                .OrderByDescending(x =>
                    x.Movies.Count(m => m.MovieStatus))
                .ThenBy(x => x.GenreTitle)
                .Take(count)
                .ToList();
        }

        public int GetMovieCountByGenre(int genreId)
        {
            return _context.Movies
                .Count(x => x.GenreId == genreId);
        }
    }
}
