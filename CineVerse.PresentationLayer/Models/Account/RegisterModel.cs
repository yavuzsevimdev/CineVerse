using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Models.Account
{
    public class RegisterModel
    {
        [Required(ErrorMessage = "Validation_FullNameFieldRequired")]
        [StringLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_EmailAddressRequired")]
        [EmailAddress(ErrorMessage = "Validation_EmailInvalid")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_PasswordFieldRequired")]
        [MinLength(8, ErrorMessage = "Identity_PasswordTooShort")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_ConfirmPasswordRequired")]
        [DataType(DataType.Password)]
        [Compare(nameof(Password), ErrorMessage = "Validation_PasswordMismatch")]
        public string ConfirmPassword { get; set; } = string.Empty;

        public string? ReturnUrl { get; set; }
    }
}