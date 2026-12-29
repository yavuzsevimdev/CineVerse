using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.DataAccessLayer.EntityFramework
{
    public class EfActorDal : GenericRepository<Actor>, IActorDal
    {
        private readonly CineverseContext _context;

        public EfActorDal(CineverseContext context) : base(context)
        {
            _context = context;
        }

        public List<Actor> GetActiveActors()
        {
            return _context.Actors
                .AsNoTracking()
                .Where(x => x.ActorStatus)
                .OrderBy(x => x.ActorName)
                .ThenBy(x => x.ActorSurname)
                .ToList();
        }
    }
}
