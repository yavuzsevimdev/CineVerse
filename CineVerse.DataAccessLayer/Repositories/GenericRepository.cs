using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace CineVerse.DataAccessLayer.Repositories
{
    public class GenericRepository<T> : IGenericDal<T>
        where T : class
    {
        private readonly CineverseContext _context;

        public GenericRepository(CineverseContext context)
        {
            _context = context;
        }

        public void Delete(T entity)
        {
            _context.Set<T>().Remove(entity);
            _context.SaveChanges();
        }

        public List<T> GetAll()
        {
            return _context.Set<T>().AsNoTracking().ToList();
        }

        public T? GetById(params object[] keyValues)
        {
            ArgumentNullException.ThrowIfNull(keyValues);

            if (keyValues.Length == 0)
            {
                throw new ArgumentException("At least one primary key value is required.", nameof(keyValues));
            }

            return _context.Set<T>().Find(keyValues);
        }

        public List<T> GetListByFilter(Expression<Func<T, bool>> filter)
        {
            ArgumentNullException.ThrowIfNull(filter);

            return _context.Set<T>().AsNoTracking().Where(filter).ToList();
        }

        public void Insert(T entity)
        {
            _context.Set<T>().Add(entity);
            _context.SaveChanges();
        }

        public void Update(T entity)
        {
            _context.Set<T>().Update(entity);
            _context.SaveChanges();
        }
    }
}
