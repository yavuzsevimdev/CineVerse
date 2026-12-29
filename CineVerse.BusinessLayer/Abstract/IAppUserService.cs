using CineVerse.EntityLayer.Entities;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IAppUserService : IGenericService<AppUser>
    {
        List<AppUser> TGetActiveUsers();

        void TChangeStatus(string appUserId, bool status);
    }
}
