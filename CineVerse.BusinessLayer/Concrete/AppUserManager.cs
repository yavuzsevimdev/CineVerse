using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class AppUserManager : GenericService<AppUser>, IAppUserService
    {
        private readonly IAppUserDal _appUserDal;
        private readonly IValidator<AppUser> _validator;
        private readonly IStringLocalizer<BusinessMessages> _localizer;

        public AppUserManager(IAppUserDal appUserDal, IValidator<AppUser> validator, IStringLocalizer<BusinessMessages> localizer) : base(appUserDal)
        {
            _appUserDal = appUserDal;
            _validator = validator;
            _localizer = localizer;
        }

        public List<AppUser> TGetActiveUsers()
        {
            return _appUserDal.GetListByFilter(x => x.AppUserStatus);
        }

        public override void TInsert(AppUser entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            entity.Name = entity.Name?.Trim() ?? string.Empty;

            if (string.IsNullOrWhiteSpace(entity.AppUserId))
            {
                entity.AppUserId = Guid.NewGuid().ToString();
            }

            _validator.ValidateAndThrow(entity);

            base.TInsert(entity);
        }

        public override void TUpdate(AppUser entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            var existingUser = _appUserDal.GetById(entity.AppUserId);

            if (existingUser == null)
            {
                throw new ValidationException(_localizer["AppUser_NotFound"].Value);
            }

            existingUser.Name = entity.Name?.Trim() ?? string.Empty;
            existingUser.AppUserStatus = entity.AppUserStatus;

            _validator.ValidateAndThrow(existingUser);

            _appUserDal.Update(existingUser);
        }

        public override void TDelete(AppUser entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            var existingUser = _appUserDal.GetById(entity.AppUserId);

            if (existingUser == null)
            {
                throw new ValidationException(_localizer["AppUser_NotFound"].Value);
            }

            existingUser.AppUserStatus = false;

            _appUserDal.Update(existingUser);
        }

        public void TChangeStatus(string appUserId, bool status)
        {
            var existingUser = _appUserDal.GetById(appUserId);

            if (existingUser == null)
            {
                throw new ValidationException(_localizer["AppUser_NotFound"].Value);
            }

            existingUser.AppUserStatus = status;

            _appUserDal.Update(existingUser);
        }
    }
}
