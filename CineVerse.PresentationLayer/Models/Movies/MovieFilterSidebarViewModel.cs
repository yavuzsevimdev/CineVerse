namespace CineVerse.PresentationLayer.Models.Movies
{
    public class MovieFilterSidebarViewModel
    {
        public int TotalMovieCount { get; set; }

        public List<GenreFilterItemViewModel> Genres { get; set; } = new();

        public List<int> Years { get; set; } = new();

        public int? SelectedMinYear { get; set; }

        public int? SelectedMaxYear { get; set; }

        public decimal SelectedMinRating { get; set; }

        public List<int> SelectedGenres { get; set; } = new();

        public List<string> SelectedDurations { get; set; } = new();

        public List<string> SelectedCountries { get; set; } = new();

        public List<string> SelectedLanguages { get; set; } = new();

        public List<string> SelectedAgeRatings { get; set; } = new();

        public List<string> SelectedQualities { get; set; } = new();

        public List<MovieFilterOptionViewModel> Countries { get; set; } = new();

        public List<MovieFilterOptionViewModel> Languages { get; set; } = new();

        public List<MovieFilterOptionViewModel> AgeRatings { get; set; } = new();

        public List<MovieFilterOptionViewModel> Qualities { get; set; } = new();

        public int Under90Count { get; set; }

        public int From90To120Count { get; set; }

        public int From120To150Count { get; set; }

        public int Over150Count { get; set; }
    }

    public class GenreFilterItemViewModel
    {
        public int GenreId { get; set; }

        public string GenreTitle { get; set; } = string.Empty;

        public int Count { get; set; }
    }

    public class MovieFilterOptionViewModel
    {
        public string Value { get; set; } = string.Empty;

        public string LabelKey { get; set; } = string.Empty;

        public int Count { get; set; }
    }
}
