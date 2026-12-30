using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.Account
{
    public class LoginModel
    {
        [Required(ErrorMessage = "Validation_EmailAddressRequired")]
        [EmailAddress(ErrorMessage = "Validation_EmailInvalid")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_PasswordRequired")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;

        public bool RememberMe { get; set; }

        public string? ReturnUrl { get; set; }
    }
}