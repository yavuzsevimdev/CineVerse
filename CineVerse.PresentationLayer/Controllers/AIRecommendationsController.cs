using Microsoft.Extensions.Localization;
using CineVerse.BusinessLayer.Abstract;
using CineVerse.PresentationLayer.Models.AI;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace CineVerse.PresentationLayer.Controllers
{
    [AllowAnonymous]
    public class AIRecommendationsController : Controller
    {
        private readonly IAIRecommendationService _aiService;
        private readonly ILogger<AIRecommendationsController> _logger;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public AIRecommendationsController(IAIRecommendationService aiService, ILogger<AIRecommendationsController> logger, IStringLocalizer<SharedResource> localizer)
        {
            _localizer = localizer;
            _aiService = aiService;
            _logger = logger;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [EnableRateLimiting("ai-recommendations")]
        public async Task<IActionResult> Recommend(AIRecommendationRequestModel model, CancellationToken cancellationToken)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new
                {
                    success = false,
                    message = _localizer["AI_InvalidMovieRequest"].Value
                });
            }

            try
            {
                var recommendations = await _aiService.RecommendAsync(model.Prompt, cancellationToken);

                var result = recommendations.Select(movie => new
                {
                    movie.MovieTitle,
                    movie.PosterUrl,
                    movie.ReleaseYear,
                    movie.GenreName,
                    movie.ImdbRating,
                    movie.Reason,
                    DetailUrl = Url.Action("Detail", "Movies", new { slug = movie.MovieSlug })
                });

                return Ok(new
                {
                    success = true,
                    message = recommendations.Any() ? _localizer["AI_RecommendationsReady"].Value : _localizer["AI_NoMatches"].Value,
                    recommendations = result
                });
            }
            catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "CineVerse AI recommendation request failed.");

                return StatusCode(502, new
                {
                    success = false,
                    message = _localizer["AI_RecommendationsUnavailable"].Value
                });
            }
        }
    }
}