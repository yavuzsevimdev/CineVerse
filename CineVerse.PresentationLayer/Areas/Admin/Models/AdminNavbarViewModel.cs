namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class AdminNavbarViewModel
    {
        public string UserId { get; set; }
        public string DisplayName { get; set; }
        public string Email { get; set; }
        public string Initials { get; set; }
        public int PendingReviewCount { get; set; }
    }
}
