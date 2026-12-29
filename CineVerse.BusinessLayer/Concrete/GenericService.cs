using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using System.Linq.Expressions;

namespace CineVerse.BusinessLayer.Concrete
{
    public class GenericService<T> : IGenericService<T>
        where T : class
    {
        protected readonly IGenericDal<T> _genericDal;

        public GenericService(IGenericDal<T> genericDal)
        {
            _genericDal = genericDal;
        }

        public virtual void TInsert(T entity)
        {
            _genericDal.Insert(entity);
        }

        public virtual void TUpdate(T entity)
        {
            _genericDal.Update(entity);
        }

        public virtual void TDelete(T entity)
        {
            _genericDal.Delete(entity);
        }

        public virtual List<T> TGetAll()
        {
            return _genericDal.GetAll();
        }

        public virtual T? TGetById(params object[] keyValues)
        {
            return _genericDal.GetById(keyValues);
        }

        public virtual List<T> TGetListByFilter(
            Expression<Func<T, bool>> filter)
        {
            return _genericDal.GetListByFilter(filter);
        }
    }
}
