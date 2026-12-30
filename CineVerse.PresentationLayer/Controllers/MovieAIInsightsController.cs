using Microsoft.Extensions.Localization;
using CineVerse.BusinessLayer.Abstract;
using CineVerse.PresentationLayer.Models.AI;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using System.Globalization;

namespace CineVerse.PresentationLayer.Controllers
{
    [AllowAnonymous]
    public class MovieAIInsightsController : Controller
    {
        private readonly IMovieService _movieService;
        private readonly IMovieAIInsightsService _aiService;
        private readonly ILogger<MovieAIInsightsController> _logger;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public MovieAIInsightsController(
            IMovieService movieService,
            IMovieAIInsightsService aiService,
            ILogger<MovieAIInsightsController> logger,
            IStringLocalizer<SharedResource> localizer)
        {
            _localizer = localizer;
            _movieService = movieService;
            _aiService = aiService;
            _logger = logger;
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [EnableRateLimiting("ai-insights")]
        public async Task<IActionResult> Generate(
            MovieAIInsightRequestModel model,
            CancellationToken cancellationToken)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new
                {
                    success = false,
                    message = _localizer["AI_InvalidRequest"].Value
                });
            }

            var movie = _movieService.TGetMovieWithDetails(
                model.MovieSlug);

            if (movie == null)
            {
                return NotFound(new
                {
                    success = false,
                    message = _localizer["AI_MovieNotFound"].Value
                });
            }

            if (model.InsightType == "question" &&
                string.IsNullOrWhiteSpace(model.Question))
            {
                return BadRequest(new
                {
                    success = false,
                    message = _localizer["AI_EnterQuestion"].Value
                });
            }

            try
            {
                var result = await _aiService.GenerateAsync(
                    movie,
                    model.InsightType,
                    model.Question,
                    CultureInfo.CurrentUICulture.TwoLetterISOLanguageName,
                    cancellationToken);

                var recommendations = result.Recommendations.Select(x => new
                {
                    x.MovieTitle,
                    x.PosterUrl,
                    x.ReleaseYear,
                    x.GenreName,
                    x.ImdbRating,
                    x.Reason,

                    DetailUrl = Url.Action(
                        "Detail",
                        "Movies",
                        new { slug = x.MovieSlug })
                });

                return Ok(new
                {
                    success = true,
                    answer = result.Answer,
                    recommendations
                });
            }
            catch (OperationCanceledException)
                when (cancellationToken.IsCancellationRequested)
            {
                throw;
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Movie AI Insights failed for {MovieSlug}",
                    model.MovieSlug);

                return StatusCode(502, new
                {
                    success = false,
                    message = _localizer["AI_Unavailable"].Value
                });
            }
        }
    }
}