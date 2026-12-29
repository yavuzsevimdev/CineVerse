namespace CineVerse.PresentationLayer.Models.Home
{
    public class GenreHomeViewModel
    {
        public int GenreId { get; set; }

        public string GenreTitle { get; set; } = string.Empty;

        public int MovieCount { get; set; }

        public string? ImageUrl { get; set; }

        public string CssClass { get; set; } = string.Empty;
    }
}