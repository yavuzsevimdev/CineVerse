using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.AI
{
    public class AIRecommendationRequestModel
    {
        [Required]
        [StringLength(140, MinimumLength = 3)]
        public string Prompt { get; set; } = string.Empty;
    }
}