using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.EntityLayer.DTOs.AI
{
    public class MovieAIInsightResultDto
    {
        public string Answer { get; set; } = string.Empty;

        public List<MovieAIInsightRecommendationDto> Recommendations { get; set; } = new();
    }
}
