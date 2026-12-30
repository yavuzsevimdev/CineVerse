using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class CreateUserModel
    {
        [Required(ErrorMessage = "Validation_FullNameRequired")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_UserNameRequired")]
        public string UserName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_EmailRequired")]
        [EmailAddress(ErrorMessage = "Validation_EmailInvalidShort")]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_PasswordRequired")]
        [DataType(DataType.Password)]
        public string Password { get; set; } = string.Empty;

        [Compare(nameof(Password), ErrorMessage = "Validation_PasswordMismatch")]
        [DataType(DataType.Password)]
        public string ConfirmPassword { get; set; } = string.Empty;

        public bool AppUserStatus { get; set; } = true;
    }
}
