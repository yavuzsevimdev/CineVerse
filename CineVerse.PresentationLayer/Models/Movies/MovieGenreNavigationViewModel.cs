using CineVerse.EntityLayer.Entities;

namespace CineVerse.PresentationLayer.Models.Movies
{
    public class MovieGenreNavigationViewModel
    {
        public IEnumerable<Genre> Genres { get; set; } = new List<Genre>();

        public int? SelectedGenreId { get; set; }
    }
}