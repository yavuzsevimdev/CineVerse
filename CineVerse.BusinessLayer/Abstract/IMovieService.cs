using CineVerse.EntityLayer.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IMovieService : IGenericService<Movie>
    {
        public List<Movie> TGetAllMoviesWithGenres();
    }
}
