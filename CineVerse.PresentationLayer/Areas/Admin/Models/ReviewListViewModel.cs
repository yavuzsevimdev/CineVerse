using CineVerse.EntityLayer.Entities;

namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class ReviewListViewModel
    {
        // Filtreler (adres satırından gelir)
        public string? Search { get; set; }
        public string Status { get; set; } = "all";   // all | pending | published | removed
        public int? MovieId { get; set; }
        public int? Rating { get; set; }
        public bool SpoilerOnly { get; set; }
        public string Sort { get; set; } = "newest";  // newest | oldest | liked | rating

        // Listeler
        public List<Review> PendingReviews { get; set; } = [];
        public List<Review> Reviews { get; set; } = new();

        // Sayfalama
        public int Page { get; set; } = 1;
        public int TotalPages { get; set; } = 1;
        public int FilteredCount { get; set; }

        // İstatistikler
        public int TotalCount { get; set; }
        public int PendingCount { get; set; }
        public int PublishedCount { get; set; }
        public int RemovedCount { get; set; }

        // Filtre seçenekleri
        public List<(int Id, string Title)> Movies { get; set; } = new();
        public List<int> Ratings { get; set; } = new();

        public bool HasFilter =>
            !string.IsNullOrWhiteSpace(Search) || Status != "all" || MovieId.HasValue || Rating.HasValue || SpoilerOnly;
    }
}
