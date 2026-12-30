using CineVerse.EntityLayer.Entities;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IActorDal : IGenericDal<Actor>
    {
        List<Actor> GetActiveActors();

        List<Actor> GetActorsWithMovieActors();
    }
}
