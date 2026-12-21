using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Concrete
{
    public class GenreManager : IGenreService
    {
        private readonly IGenreDal _genreDal;

        public GenreManager(IGenreDal genreDal)
        {
            _genreDal = genreDal;
        }

        public void TDelete(Genre entity)
        {
            _genreDal.Delete(entity);
        }

        public List<Genre> TGetAll()
        {
            return _genreDal.GetAll();
        }

        public Genre TGetById(int id)
        {
            return _genreDal.GetById(id);
        }

        public void TInsert(Genre entity)
        {
            _genreDal.Insert(entity);
        }

        public void TUpdate(Genre entity)
        {
            _genreDal.Update(entity);
        }
    }
}