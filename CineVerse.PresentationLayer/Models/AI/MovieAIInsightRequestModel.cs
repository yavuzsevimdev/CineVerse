using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.AI
{
    public class MovieAIInsightRequestModel
    {
        [Required]
        public string MovieSlug { get; set; } = string.Empty;

        [Required]
        [RegularExpression("^(question|watch|similar|details|explain)$")]
        public string InsightType { get; set; } = "question";

        [StringLength(160)]
        public string? Question { get; set; }
    }
}
