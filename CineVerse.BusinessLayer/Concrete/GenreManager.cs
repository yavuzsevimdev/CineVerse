using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using System.Linq.Expressions;

namespace CineVerse.BusinessLayer.Concrete
{
    public class GenreManager : IGenreService
    {
        private readonly IGenreDal _genreDal;
        private readonly IValidator<Genre> _validator;

        public GenreManager(IGenreDal genreDal, IValidator<Genre> validator)
        {
            _genreDal = genreDal;
            _validator = validator;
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

        public List<Genre> TGetListByFilter(Expression<Func<Genre, bool>> filter)
        {
            throw new NotImplementedException();
        }

        public void TInsert(Genre entity)
        {
            _validator.ValidateAndThrow(entity);
            _genreDal.Insert(entity);
        }

        public void TUpdate(Genre entity)
        {
            _genreDal.Update(entity);
        }
    }
}