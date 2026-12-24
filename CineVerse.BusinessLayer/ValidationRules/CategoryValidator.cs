using CineVerse.BusinessLayer.Messages;
using CineVerse.EntityLayer.Entities;
using FluentValidation;

namespace CineVerse.BusinessLayer.ValidationRules
{
    public class CategoryValidator : AbstractValidator<Genre>
    {
        public CategoryValidator()
        {
            RuleFor(x => x.GenreTitle).NotEmpty().WithMessage(GenreMessages.TitleRequired);
            RuleFor(x => x.GenreTitle).MinimumLength(3).WithMessage(GenreMessages.TitleMinLength);
            RuleFor(x => x.GenreTitle).MaximumLength(30).WithMessage(GenreMessages.TitleMaxLength);
            RuleFor(x => x.GenreIcon).NotEmpty().WithMessage(GenreMessages.IconRequired);
        }
    }
}
