
using System.Linq.Expressions;

namespace CineVerse.DataAccessLayer.Abstract
{
    public interface IGenericDal<T> where T : class
    {
        void Insert(T entity);
        void Update(T entity);
        void Delete(T entity);
        List<T> GetAll();
        T? GetById(params object[] keyValues);
        List<T> GetListByFilter(Expression<Func<T, bool>> filter);
    }
}
