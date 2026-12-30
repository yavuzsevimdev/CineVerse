using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Areas.Admin.Models
{
    public class UpdateUserModel
    {
        public string Id { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_FullNameRequired")]
        public string Name { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_UserNameRequired")]
        public string UserName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Validation_EmailRequired")]
        [EmailAddress(ErrorMessage = "Validation_EmailInvalidShort")]
        public string Email { get; set; } = string.Empty;

        public bool AppUserStatus { get; set; }
    }
}
