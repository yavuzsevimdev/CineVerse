using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IActorService : IGenericService<Actor>
    {
        List<Actor> TGetActiveActors();
        List<Actor> TGetActorsWithMovieActors();
    }
}
