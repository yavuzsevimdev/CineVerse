using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IGenreService : IGenericService<Genre>
    {
        List<Genre> TGetActiveGenres();

        List<Genre> TGetPopularGenres(int count);

        int TGetMovieCountByGenre(int genreId);
    }
}
