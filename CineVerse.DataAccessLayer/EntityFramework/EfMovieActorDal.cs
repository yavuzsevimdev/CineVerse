using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfMovieActorDal : GenericRepository<MovieActor>, IMovieActorDal
    {
        private readonly CineverseContext _context;

        public EfMovieActorDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<MovieActor> GetMovieActorsByMovieId(int movieId)
        {
            return _context.MovieActors
                .AsNoTracking()
                .Include(x => x.Actor)
                .Where(x => x.MovieId == movieId && x.Actor.ActorStatus)
                .OrderBy(x => x.CastOrder)
                .ToList();
        }

        public List<MovieActor> GetMovieActorsByActorId(int actorId)
        {
            return _context.MovieActors
                .AsNoTracking()
                .Include(x => x.Movie)
                    .ThenInclude(x => x.Genre)
                .Where(x =>
                    x.ActorId == actorId &&
                    x.Movie.MovieStatus)
                .OrderByDescending(x => x.Movie.MovieReleaseDate)
                .ToList();
        }

        public MovieActor? GetMovieActorByMovieAndActor(int movieId, int actorId)
        {
            return _context.MovieActors
                .FirstOrDefault(x =>
                    x.MovieId == movieId &&
                    x.ActorId == actorId);
        }
    }
}
