using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Messages
{
    public class GenreMessages
    {
        // CRUD Messages
        public const string Added = "Kategori başarıyla eklendi.";
        public const string Updated = "Kategori başarıyla güncellendi.";
        public const string Deleted = "Kategori başarıyla silindi.";
        public const string NotFound = "Kategori bulunamadı.";
        public const string AlreadyExists = "Bu kategori zaten mevcut.";

        // Validation Messages
        public const string TitleRequired = "Kategori adı boş geçilemez.";
        public const string TitleMinLength = "Kategori adı en az 3 karakter olmalıdır.";
        public const string TitleMaxLength = "Kategori adı en fazla 30 karakter olmalıdır.";
        public const string IconRequired = "Kategori ikonu boş geçilemez.";
    }
}
