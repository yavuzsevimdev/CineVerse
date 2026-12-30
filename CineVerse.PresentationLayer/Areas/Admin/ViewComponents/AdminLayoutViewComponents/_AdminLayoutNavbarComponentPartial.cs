using CineVerse.BusinessLayer.Abstract;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Areas.Admin.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Areas.Admin.ViewComponents.AdminLayoutViewComponents
{
    public class _AdminLayoutNavbarComponentPartial : ViewComponent
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly IReviewService _reviewService;

        public _AdminLayoutNavbarComponentPartial(UserManager<AppUser> userManager, IReviewService reviewService)
        {
            _userManager = userManager;
            _reviewService = reviewService;
        }

        public async Task<IViewComponentResult> InvokeAsync()
        {
            var user = await _userManager.GetUserAsync(HttpContext.User);

            var displayName = !string.IsNullOrWhiteSpace(user?.Name)
                ? user.Name.Trim()
                : user?.Email ?? "Admin";

            var words = displayName.Split(' ', StringSplitOptions.RemoveEmptyEntries);

            var initials = words.Length > 1
                ? $"{words[0][0]}{words[words.Length - 1][0]}"
                : $"{words[0][0]}";

            var model = new AdminNavbarViewModel
            {
                UserId = user?.Id,
                DisplayName = displayName,
                Email = user?.Email,
                Initials = initials.ToUpper(),
                PendingReviewCount = _reviewService.TGetAll().Count(x => !x.ReviewIsApproved)
            };

            return View(model);
        }
    }
}
