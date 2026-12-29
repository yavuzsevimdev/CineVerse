using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.Reviews
{
    public class CreateReviewViewModel
    {
        [Required]
        public string MovieSlug { get; set; } = string.Empty;

        [Required(ErrorMessage = "Yorum başlığı zorunludur.")]
        [StringLength(100, MinimumLength = 5,
            ErrorMessage = "Başlık 5-100 karakter arasında olmalıdır.")]
        public string ReviewTitle { get; set; } = string.Empty;

        [Required(ErrorMessage = "Yorum metni zorunludur.")]
        [StringLength(2000, MinimumLength = 20,
            ErrorMessage = "Yorum 20-2000 karakter arasında olmalıdır.")]
        public string ReviewComment { get; set; } = string.Empty;

        [Range(1, 10, ErrorMessage = "Puan 1 ile 10 arasında olmalıdır.")]
        public int ReviewRating { get; set; }

        public bool ReviewContainsSpoiler { get; set; }

        public string? ReturnUrl { get; set; }
    }
}