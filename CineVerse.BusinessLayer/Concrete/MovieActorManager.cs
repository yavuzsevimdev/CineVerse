using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class MovieActorManager : GenericService<MovieActor>, IMovieActorService
    {
        private readonly IMovieActorDal _movieActorDal;
        private readonly IMovieDal _movieDal;
        private readonly IActorDal _actorDal;
        private readonly IStringLocalizer<BusinessMessages> _localizer;

        public MovieActorManager(IMovieActorDal movieActorDal, IMovieDal movieDal, IActorDal actorDal, IStringLocalizer<BusinessMessages> localizer) : base(movieActorDal)
        {
            _movieActorDal = movieActorDal;
            _movieDal = movieDal;
            _actorDal = actorDal;
            _localizer = localizer;
        }

        public List<MovieActor> TGetMovieActorsByMovieId(int movieId)
        {
            return _movieActorDal.GetMovieActorsByMovieId(movieId);
        }

        public List<MovieActor> TGetMovieActorsByActorId(int actorId)
        {
            return _movieActorDal.GetMovieActorsByActorId(actorId);
        }

        public MovieActor? TGetMovieActorByMovieAndActor(int movieId, int actorId)
        {
            return _movieActorDal.GetMovieActorByMovieAndActor(movieId, actorId);
        }

        public override void TInsert(MovieActor entity)
        {
            ValidateMovieActor(entity);

            var existingMapping = _movieActorDal.GetMovieActorByMovieAndActor(entity.MovieId, entity.ActorId);

            if (existingMapping != null)
            {
                throw new ValidationException(_localizer["MovieActor_AlreadyExists"].Value);
            }

            base.TInsert(entity);
        }

        public override void TUpdate(MovieActor entity)
        {
            ValidateMovieActor(entity);

            var existingMapping = _movieActorDal.GetById(entity.MovieActorId);

            if (existingMapping == null)
            {
                throw new ValidationException(_localizer["MovieActor_NotFound"].Value);
            }

            var duplicateMapping = _movieActorDal.GetMovieActorByMovieAndActor(entity.MovieId, entity.ActorId);

            if (duplicateMapping != null && duplicateMapping.MovieActorId != entity.MovieActorId)
            {
                throw new ValidationException(_localizer["MovieActor_AlreadyExists"].Value);
            }

            existingMapping.MovieId = entity.MovieId;
            existingMapping.ActorId = entity.ActorId;
            existingMapping.CharacterName = entity.CharacterName;
            existingMapping.CastOrder = entity.CastOrder;
            existingMapping.IsLeadingRole = entity.IsLeadingRole;

            _movieActorDal.Update(existingMapping);
        }

        public override void TDelete(MovieActor entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            var existingMapping = _movieActorDal.GetById(entity.MovieActorId);

            if (existingMapping == null)
            {
                throw new ValidationException(_localizer["MovieActor_NotFound"].Value);
            }

            base.TDelete(existingMapping);
        }

        private void ValidateMovieActor(MovieActor entity)
        {
            ArgumentNullException.ThrowIfNull(entity);

            if (entity.MovieId <= 0 || _movieDal.GetById(entity.MovieId) == null)
            {
                throw new ValidationException(_localizer["MovieActor_MovieNotFound"].Value);
            }

            if (entity.ActorId <= 0 || _actorDal.GetById(entity.ActorId) == null)
            {
                throw new ValidationException(_localizer["MovieActor_ActorNotFound"].Value);
            }

            if (entity.CastOrder < 0)
            {
                throw new ValidationException(_localizer["MovieActor_CastOrder_Invalid"].Value);
            }

            entity.CharacterName = entity.CharacterName?.Trim() ?? string.Empty;
        }
    }
}
