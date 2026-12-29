namespace CineVerse.EntityLayer.Entities
{
    public class Review
    {
        public int ReviewId { get; set; }
        public string ReviewTitle { get; set; }
        public string ReviewComment { get; set; }
        public int ReviewRating { get; set; }
        public DateTime ReviewDate { get; set; }
        public bool ReviewContainsSpoiler { get; set; }
        public bool ReviewIsApproved { get; set; }
        public bool ReviewStatus { get; set; }
        public int ReviewLikeCount { get; set; }

        public int MovieId { get; set; }
        public Movie Movie { get; set; } = null!;

        public string AppUserId { get; set; } = string.Empty;

        public AppUser AppUser { get; set; } = null!;
    }
}

