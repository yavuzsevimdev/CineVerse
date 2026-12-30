using System.Globalization;
using CineVerse.EntityLayer.Entities;
using Microsoft.Extensions.Localization;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace CineVerse.PresentationLayer.Areas.Admin.Reports
{
    public static class MovieListPdfReport
    {
        public static byte[] Create(List<Movie> movies, IStringLocalizer<SharedResource> localizer)
        {
            var culture = CultureInfo.CurrentCulture;

            return Document.Create(document =>
            {
                document.Page(page =>
                {
                    page.Size(PageSizes.A4.Landscape());
                    page.Margin(30);
                    page.DefaultTextStyle(x => x.FontSize(10));

                    page.Header().PaddingBottom(12).Column(column =>
                    {
                        column.Item().Text(localizer["Pdf_Title"].Value).FontSize(18).Bold();
                        column.Item().Text(localizer["Pdf_ReportDate", DateTime.Now.ToString("dd.MM.yyyy HH:mm", culture)].Value);
                        column.Item().Text(localizer["Pdf_TotalMovies", movies.Count].Value);
                    });

                    page.Content().Table(table =>
                    {
                        table.ColumnsDefinition(columns =>
                        {
                            columns.ConstantColumn(30);
                            columns.RelativeColumn(3);
                            columns.RelativeColumn(1.6f);
                            columns.ConstantColumn(80);
                            columns.ConstantColumn(60);
                            columns.ConstantColumn(50);
                            columns.ConstantColumn(55);
                        });

                        table.Header(header =>
                        {
                            string[] titles = { "#", localizer["Pdf_MovieName"], localizer["Pdf_Genre"], localizer["Pdf_ReleaseDate"], localizer["Pdf_Duration"], "IMDb", localizer["Pdf_Status"] };

                            foreach (var title in titles)
                            {
                                header.Cell()
                                    .Background("#171C28")
                                    .Padding(6)
                                    .Text(title).FontColor(Colors.White).Bold();
                            }
                        });

                        var row = 1;

                        foreach (var movie in movies)
                        {
                            var background = row % 2 == 0 ? "#F3F4F6" : "#FFFFFF";

                            IContainer Cell() => table.Cell()
                                .Background(background)
                                .BorderBottom(0.5f)
                                .BorderColor("#D1D5DB")
                                .Padding(6);

                            Cell().Text(row.ToString());
                            Cell().Text(movie.MovieTitle);
                            Cell().Text(localizer[movie.Genre?.GenreTitle ?? "-"].Value);
                            Cell().Text(movie.MovieReleaseDate.ToString("dd.MM.yyyy", culture));
                            Cell().Text($"{movie.MovieDuration} {localizer["MinuteShort"]}");
                            Cell().Text(movie.MovieImdbRating.ToString("0.0", culture));
                            Cell().Text(localizer[movie.MovieStatus ? "Common_Active" : "Common_Inactive"].Value);

                            row++;
                        }
                    });

                    page.Footer().AlignRight().Text(text =>
                    {
                        text.Span(localizer["Pdf_Page"] + " ");
                        text.CurrentPageNumber();
                        text.Span(" / ");
                        text.TotalPages();
                    });
                });
            }).GeneratePdf();
        }
    }
}
