using System.Globalization;
using CineVerse.EntityLayer.Entities;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace CineVerse.PresentationLayer.Areas.Admin.Reports
{
    public static class MovieListPdfReport
    {
        public static byte[] Create(List<Movie> movies)
        {
            var tr = new CultureInfo("tr-TR");

            return Document.Create(document =>
            {
                document.Page(page =>
                {
                    page.Size(PageSizes.A4.Landscape());
                    page.Margin(30);
                    page.DefaultTextStyle(x => x.FontSize(10));

                    page.Header().PaddingBottom(12).Column(column =>
                    {
                        column.Item().Text("CineVerse Film Listesi Raporu").FontSize(18).Bold();
                        column.Item().Text($"Rapor tarihi: {DateTime.Now.ToString("dd.MM.yyyy HH:mm", tr)}");
                        column.Item().Text($"Toplam film: {movies.Count}");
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

                        // Tablo başlığı her sayfada tekrar eder
                        table.Header(header =>
                        {
                            string[] titles = { "#", "Film Adı", "Kategori", "Yayın Tarihi", "Süre", "IMDb", "Durum" };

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
                            Cell().Text(movie.Genre?.GenreTitle ?? "-");
                            Cell().Text(movie.MovieReleaseDate.ToString("dd.MM.yyyy", tr));
                            Cell().Text($"{movie.MovieDuration} dk");
                            Cell().Text(movie.MovieImdbRating.ToString("0.0", tr));
                            Cell().Text(movie.MovieStatus ? "Aktif" : "Pasif");

                            row++;
                        }
                    });

                    page.Footer().AlignRight().Text(text =>
                    {
                        text.Span("Sayfa ");
                        text.CurrentPageNumber();
                        text.Span(" / ");
                        text.TotalPages();
                    });
                });
            }).GeneratePdf();
        }
    }
}
