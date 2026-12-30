using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class ActorManager : GenericService<Actor>, IActorService
    {
        private readonly IActorDal _actorDal;
        private readonly IValidator<Actor> _validator;
        private readonly IStringLocalizer<BusinessMessages> _localizer;

        public ActorManager(IActorDal actorDal, IValidator<Actor> validator, IStringLocalizer<BusinessMessages> localizer) : base(actorDal)
        {
            _actorDal = actorDal;
            _validator = validator;
            _localizer = localizer;
        }

        public List<Actor> TGetActiveActors()
        {
            return _actorDal.GetActiveActors();
        }

        public override void TInsert(Actor entity)
        {
            NormalizeActor(entity);

            _validator.ValidateAndThrow(entity);

            base.TInsert(entity);
        }

        public override void TUpdate(Actor entity)
        {
            if (entity.ActorId <= 0 || _actorDal.GetById(entity.ActorId) == null)
            {
                throw new ValidationException(_localizer["Actor_NotFound"].Value);
            }

            NormalizeActor(entity);

            _validator.ValidateAndThrow(entity);

            base.TUpdate(entity);
        }

        public override void TDelete(Actor entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            if (entity.ActorId <= 0 ||
                _actorDal.GetById(entity.ActorId) == null)
            {
                throw new ValidationException(
                    _localizer["Actor_NotFound"].Value);
            }

            base.TDelete(entity);
        }

        private void NormalizeActor(Actor entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            entity.ActorName = entity.ActorName?.Trim() ?? string.Empty;
            entity.ActorSurname = entity.ActorSurname?.Trim() ?? string.Empty;
            entity.ActorBirthPlace = entity.ActorBirthPlace?.Trim() ?? string.Empty;
            entity.ActorNationality = entity.ActorNationality?.Trim() ?? string.Empty;
            entity.ActorBiography = entity.ActorBiography?.Trim();
        }

        public List<Actor> TGetActorsWithMovieActors()
        {
            return _actorDal.GetActorsWithMovieActors();
        }
    }
}
