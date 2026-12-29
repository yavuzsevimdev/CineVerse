using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IMovieActorService : IGenericService<MovieActor>
    {
        List<MovieActor> TGetMovieActorsByMovieId(int movieId);

        List<MovieActor> TGetMovieActorsByActorId(int actorId);

        MovieActor? TGetMovieActorByMovieAndActor(int movieId, int actorId);
    }
}
