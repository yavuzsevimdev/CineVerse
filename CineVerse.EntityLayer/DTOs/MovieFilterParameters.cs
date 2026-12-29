namespace CineVerse.EntityLayer.DTOs
{
    public class MovieFilterParameters
    {
        public string? Search { get; set; }

        public int? GenreId { get; set; }
        public List<int> Genres { get; set; } = new();

        public string? Collection { get; set; }

        public int? MinYear { get; set; }
        public int? MaxYear { get; set; }

        public decimal? MinRating { get; set; }

        public List<string> Duration { get; set; } = new();
        public List<string> Country { get; set; } = new();
        public List<string> Language { get; set; } = new();
        public List<string> AgeRating { get; set; } = new();
        public List<string> Quality { get; set; } = new();

        public string? SortBy { get; set; }

        public int Page { get; set; } = 1;
        public int PageSize { get; set; } = 12;
    }
}