using System;
using System.Collections.Generic;
using System.Text;
using System.Text.RegularExpressions;

namespace CineVerse.BusinessLayer.Helpers
{
    public static class SlugHelper
    {
        public static string GenerateSlug(string text)
        {
            text = text.ToLowerInvariant();

            text = text.Replace("ç", "c")
                       .Replace("ğ", "g")
                       .Replace("ı", "i")
                       .Replace("ö", "o")
                       .Replace("ş", "s")
                       .Replace("ü", "u")
                       .Replace("İ", "i");

            text = Regex.Replace(text, @"[^a-z0-9\s-]", "");
            text = Regex.Replace(text, @"[\s-]+", "-");

            return text.Trim('-');
        }
    }
}
