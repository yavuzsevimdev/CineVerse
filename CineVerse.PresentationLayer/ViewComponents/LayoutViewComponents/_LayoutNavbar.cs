using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Shared;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Localization;
using System.Security.Claims;

namespace CineVerse.PresentationLayer.ViewComponents.LayoutViewComponents
{
    public class _LayoutNavbar : ViewComponent
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public _LayoutNavbar(UserManager<AppUser> userManager, IStringLocalizer<SharedResource> localizer)
        {
            _userManager = userManager;
            _localizer = localizer;
        }

        public async Task<IViewComponentResult> InvokeAsync()
        {
            var user = HttpContext.User;

            var isAuthenticated =
                user.Identity?.IsAuthenticated == true;

            AppUser? appUser = null;

            if (isAuthenticated)
            {
                appUser = await _userManager.GetUserAsync(user);
            }

            var firstName =
                user.FindFirst(ClaimTypes.GivenName)?.Value
                ?? user.FindFirst("given_name")?.Value;

            var lastName =
                user.FindFirst(ClaimTypes.Surname)?.Value
                ?? user.FindFirst("family_name")?.Value;

            var fullName = $"{firstName} {lastName}".Trim();

            var displayName = appUser?.Name?.Trim();

            if (string.IsNullOrWhiteSpace(displayName))
            {
                displayName = !string.IsNullOrWhiteSpace(fullName)
                    ? fullName
                    : user.Identity?.Name;
            }

            if (string.IsNullOrWhiteSpace(displayName))
            {
                displayName = isAuthenticated ? _localizer["Common_UserFallback"].Value : string.Empty;
            }

            var email =
                appUser?.Email
                ?? user.FindFirst(ClaimTypes.Email)?.Value
                ?? user.FindFirst("email")?.Value
                ?? string.Empty;

            var currentController =
                ViewContext.RouteData.Values["controller"]?.ToString()
                ?? string.Empty;

            var currentAction =
                ViewContext.RouteData.Values["action"]?.ToString()
                ?? string.Empty;

            var avatarInitial = !string.IsNullOrWhiteSpace(displayName)
                ? displayName.Trim()[0].ToString().ToUpperInvariant()
                : "U";

            var model = new NavbarViewModel
            {
                IsAuthenticated = isAuthenticated,

                DisplayName = displayName,

                Email = email,

                AvatarInitial = avatarInitial,

                CurrentController = currentController,

                CurrentAction = currentAction
            };

            return View(model);
        }
    }
}