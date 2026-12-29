namespace CineVerse.EntityLayer.Entities
{
    public class Genre
    {
        public int GenreId { get; set; }
        public string GenreTitle { get; set; }
        public string GenreIcon { get; set; }
        public bool GenreStatus { get; set; }
        public List<Movie> Movies { get; set; } = new List<Movie>();
    }
}
