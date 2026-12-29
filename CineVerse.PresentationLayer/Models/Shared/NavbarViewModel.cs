namespace CineVerse.PresentationLayer.Models.Shared
{
    public class NavbarViewModel
    {
        public bool IsAuthenticated { get; set; }

        public string DisplayName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string AvatarInitial { get; set; } = "U";

        public string CurrentController { get; set; } = string.Empty;

        public string CurrentAction { get; set; } = string.Empty;
    }
}