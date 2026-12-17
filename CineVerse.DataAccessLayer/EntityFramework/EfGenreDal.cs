using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfGenreDal : GenericRepository<Genre>, IGenreDal
    {
        public EfGenreDal(CineverseContext context) : base(context)
        {
        }
    }
}
