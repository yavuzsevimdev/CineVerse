using CineVerse.EntityLayer.DTOs.AI;
using CineVerse.EntityLayer.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Abstract
{
    public interface IMovieAIInsightsService
    {
        Task<MovieAIInsightResultDto> GenerateAsync(Movie movie, string insightType, string? question, string responseLanguage, CancellationToken cancellationToken = default);
    }
}
