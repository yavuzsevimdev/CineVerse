using CineVerse.EntityLayer.Entities;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IGenreDal : IGenericDal<Genre>
    {
        List<Genre> GetActiveGenres();

        List<Genre> GetPopularGenres(int count);

        int GetMovieCountByGenre(int genreId);
    }
}
