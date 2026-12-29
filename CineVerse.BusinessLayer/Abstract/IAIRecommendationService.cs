using CineVerse.EntityLayer.DTOs.AI;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IAIRecommendationService
    {
        Task<List<AIRecommendedMovieDto>> RecommendAsync(string prompt, CancellationToken cancellationToken = default);
    }
}
