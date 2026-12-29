using CineVerse.EntityLayer.Entities;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IMovieActorDal : IGenericDal<MovieActor>
    {
        List<MovieActor> GetMovieActorsByMovieId(int movieId);

        List<MovieActor> GetMovieActorsByActorId(int actorId);

        MovieActor? GetMovieActorByMovieAndActor(int movieId, int actorId);
    }
}
