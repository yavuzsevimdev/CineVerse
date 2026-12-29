using CineVerse.PresentationLayer.Models.Movies;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.ViewComponents.MoviesViewComponents
{
    public class _MoviesIndexCollections : ViewComponent
    {
        public IViewComponentResult Invoke()
        {
            var collections = new List<MovieCollectionCardViewModel>
            {
                new()
                {
                    Key = "award-winning",
                    CssClass = "collection-card--award",
                    IconClass = "bi bi-trophy-fill",
                    ImageUrl = "https://image.tmdb.org/t/p/w780/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
                    TitleKey = "AwardWinningMovies",
                    SubtitleKey = "AwardWinningMoviesSubtitle"
                },

                new()
                {
                    Key = "mind-bending",
                    CssClass = "collection-card--mind",
                    IconClass = "bi bi-infinity",
                    ImageUrl = "https://image.tmdb.org/t/p/w780/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
                    TitleKey = "MindBendingStories",
                    SubtitleKey = "MindBendingStoriesSubtitle"
                },

                new()
                {
                    Key = "weekend-blockbusters",
                    CssClass = "collection-card--blockbuster",
                    IconClass = "bi bi-fire",
                    ImageUrl = "https://image.tmdb.org/t/p/w780/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
                    TitleKey = "WeekendBlockbusters",
                    SubtitleKey = "WeekendBlockbustersSubtitle"
                },

                new()
                {
                    Key = "timeless-classics",
                    CssClass = "collection-card--classic",
                    IconClass = "bi bi-film",
                    ImageUrl = "https://image.tmdb.org/t/p/w780/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
                    TitleKey = "TimelessClassics",
                    SubtitleKey = "TimelessClassicsSubtitle"
                }
            };

            var selectedCollection = HttpContext.Request.Query["collection"].ToString();

            if (!collections.Any(x => x.Key == selectedCollection))
            {
                selectedCollection = null;
            }

            var model = new MovieCollectionsViewModel
            {
                Collections = collections,
                SelectedCollectionKey = selectedCollection
            };

            return View(model);
        }
    }
}