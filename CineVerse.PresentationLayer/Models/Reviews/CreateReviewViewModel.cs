using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.Reviews
{
    public class CreateReviewViewModel
    {
        [Required]
        public string MovieSlug { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_ReviewTitleRequired")]
        [StringLength(100, MinimumLength = 5,
            ErrorMessage = "Validation_ReviewTitleLength")]
        public string ReviewTitle { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_ReviewTextRequired")]
        [StringLength(2000, MinimumLength = 20,
            ErrorMessage = "Validation_ReviewTextLength")]
        public string ReviewComment { get; set; } = string.Empty;

        [Range(1, 10, ErrorMessage = "Validation_RatingRange")]
        public int ReviewRating { get; set; }

        public bool ReviewContainsSpoiler { get; set; }

        public string? ReturnUrl { get; set; }
    }
}