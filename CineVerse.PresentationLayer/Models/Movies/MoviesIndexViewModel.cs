using CineVerse.EntityLayer.DTOs;
using CineVerse.EntityLayer.Entities;

namespace CineVerse.PresentationLayer.Models.Movies
{
    public class MoviesIndexViewModel
    {
        public List<Movie> Movies { get; set; } = new();

        public MovieFilterParameters Filters { get; set; } = new();

        public int TotalCount { get; set; }

        public int CurrentPage { get; set; } = 1;

        public int PageSize { get; set; } = 12;

        public int TotalPages => TotalCount == 0 ? 0 : (int)Math.Ceiling(TotalCount / (double)Math.Max(PageSize, 1));

        public bool HasPreviousPage => CurrentPage > 1;

        public bool HasNextPage => CurrentPage < TotalPages;
    }
}
