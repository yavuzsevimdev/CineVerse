namespace CineVerse.PresentationLayer.Models.Movies
{
    public class MovieCollectionsViewModel
    {
        public List<MovieCollectionCardViewModel> Collections { get; set; }= new List<MovieCollectionCardViewModel>();
        public string? SelectedCollectionKey { get; set; }
    }
}
