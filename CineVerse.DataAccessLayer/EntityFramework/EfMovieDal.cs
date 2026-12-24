using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfMovieDal : GenericRepository<Movie>, IMovieDal
    {
        private readonly CineverseContext _context;
        public EfMovieDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<Movie> GetAllMoviesWithGenres()
        {
            var values = _context.Movies.Include(x => x.Genre).ToList();
            return values;
        }
    }
}
