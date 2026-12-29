using System.Linq.Expressions;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IGenericService<T> where T : class
    {
        void TInsert(T entity);

        void TUpdate(T entity);

        void TDelete(T entity);

        List<T> TGetAll();

        T? TGetById(params object[] keyValues);

        List<T> TGetListByFilter(Expression<Func<T, bool>> filter);
    }
}
