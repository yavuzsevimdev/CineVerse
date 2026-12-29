
using CineVerse.BusinessLayer.Abstract;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.Localization;

namespace CineVerse.BusinessLayer.Concrete
{
    public class GenreManager : GenericService<Genre>, IGenreService
    {
        private readonly IGenreDal _genreDal;
        private readonly IValidator<Genre> _validator;
        private readonly IStringLocalizer<BusinessMessages> _localizer;

        public GenreManager(IGenreDal genreDal, IValidator<Genre> validator, IStringLocalizer<BusinessMessages> localizer) : base(genreDal)
        {
            _genreDal = genreDal;
            _validator = validator;
            _localizer = localizer;
        }

        public override void TInsert(Genre entity)
        {
            ValidateGenre(entity);
            CheckDuplicateGenre(entity);

            base.TInsert(entity);
        }

        public override void TUpdate(Genre entity)
        {
            ValidateGenre(entity);
            CheckDuplicateGenre(entity);

            base.TUpdate(entity);
        }

        public override void TDelete(Genre entity)
        {
            var movieCount = _genreDal.GetMovieCountByGenre(entity.GenreId);

            if (movieCount > 0)
            {
                throw new ValidationException(_localizer["Genre_CannotDeleteWithMovies"].Value);
            }

            base.TDelete(entity);
        }

        public List<Genre> TGetActiveGenres()
        {
            return _genreDal.GetActiveGenres();
        }

        public List<Genre> TGetPopularGenres(int count)
        {
            return _genreDal.GetPopularGenres(count);
        }

        public int TGetMovieCountByGenre(int genreId)
        {
            return _genreDal.GetMovieCountByGenre(genreId);
        }

        private void ValidateGenre(Genre entity)
        {
            entity.GenreTitle = entity.GenreTitle?.Trim() ?? string.Empty;

            _validator.ValidateAndThrow(entity);
        }

        private void CheckDuplicateGenre(Genre entity)
        {
            var exists = _genreDal.GetListByFilter(x => x.GenreTitle == entity.GenreTitle && x.GenreId != entity.GenreId).Any();

            if (exists)
            {
                throw new ValidationException(_localizer["Genre_AlreadyExists"].Value);
            }
        }
    }
}
