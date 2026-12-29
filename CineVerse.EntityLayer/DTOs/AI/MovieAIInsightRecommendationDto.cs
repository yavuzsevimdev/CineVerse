using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.EntityLayer.DTOs.AI
{
    public class MovieAIInsightRecommendationDto
    {
        public int MovieId { get; set; }

        public string MovieTitle { get; set; } = string.Empty;

        public string MovieSlug { get; set; } = string.Empty;

        public string? PosterUrl { get; set; }

        public int ReleaseYear { get; set; }

        public string GenreName { get; set; } = string.Empty;

        public decimal ImdbRating { get; set; }

        public string Reason { get; set; } = string.Empty;
    }
}
