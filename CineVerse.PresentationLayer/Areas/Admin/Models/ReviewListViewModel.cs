using CineVerse.EntityLayer.Entities;

namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class ReviewListViewModel
    {
        public string? Search { get; set; }
        public string Status { get; set; } = "all";
        public int? MovieId { get; set; }
        public int? Rating { get; set; }
        public bool SpoilerOnly { get; set; }
        public string Sort { get; set; } = "newest";

        public List<Review> PendingReviews { get; set; } = [];
        public List<Review> Reviews { get; set; } = new();

        public int Page { get; set; } = 1;
        public int TotalPages { get; set; } = 1;
        public int FilteredCount { get; set; }

        public int TotalCount { get; set; }
        public int PendingCount { get; set; }
        public int PublishedCount { get; set; }
        public int RemovedCount { get; set; }

        public List<(int Id, string Title)> Movies { get; set; } = new();
        public List<int> Ratings { get; set; } = new();

        public bool HasFilter =>
            !string.IsNullOrWhiteSpace(Search) || Status != "all" || MovieId.HasValue || Rating.HasValue || SpoilerOnly;
    }
}
