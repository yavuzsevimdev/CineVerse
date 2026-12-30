using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class UpdateUserModel
    {
        public string Id { get; set; } = string.Empty;

        [Required(ErrorMessage = "Ad soyad zorunludur.")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Kullanıcı adı zorunludur.")]
        public string UserName { get; set; } = string.Empty;

        [Required(ErrorMessage = "E-posta zorunludur.")]
        [EmailAddress(ErrorMessage = "Geçerli bir e-posta girin.")]
        public string Email { get; set; } = string.Empty;

        public bool AppUserStatus { get; set; }
    }
}
