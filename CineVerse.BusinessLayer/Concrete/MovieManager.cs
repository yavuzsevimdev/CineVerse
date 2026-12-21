using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Concrete
{
    public class MovieManager : IMovieService
    {
        private readonly IMovieDal _movieDal;

        public MovieManager(IMovieDal movieDal)
        {
            _movieDal = movieDal;
        }

        public void TDelete(Movie entity)
        {
            throw new NotImplementedException();
        }

        public List<Movie> TGetAll()
        {
            return _movieDal.GetAll();
        }

        public Movie TGetById(int id)
        {
            throw new NotImplementedException();
        }

        public void TInsert(Movie entity)
        {
            throw new NotImplementedException();
        }

        public void TUpdate(Movie entity)
        {
            throw new NotImplementedException();
        }
    }
}
