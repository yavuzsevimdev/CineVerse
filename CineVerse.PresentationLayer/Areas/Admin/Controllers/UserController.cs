using Microsoft.Extensions.Localization;
using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Areas.Admin.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Globalization;

namespace CineVerse.PresentationLayer.Areas.Admin.Controllers
{
    [Area("Admin")]
    [Authorize(Roles = "Admin")]
    public class UserController : Controller
    {
        private const string AdminRole = "Admin";
        private const int PageSize = 10;

        private readonly UserManager<AppUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly IStringLocalizer<SharedResource> _localizer;

        public UserController(UserManager<AppUser> userManager, RoleManager<IdentityRole> roleManager, IStringLocalizer<SharedResource> localizer)
        {
            _localizer = localizer;
            _userManager = userManager;
            _roleManager = roleManager;
        }

        public async Task<IActionResult> UserList(string? search, string? status, string? sort, int page = 1)
        {
            var allUsers = _userManager.Users.ToList();
            var adminIds = (await _userManager.GetUsersInRoleAsync(AdminRole))
                .Select(x => x.Id)
                .ToList();

            var values = allUsers;

            if (!string.IsNullOrWhiteSpace(search))
            {
                values = values
                    .Where(x => Contains(x.Name, search)
                             || Contains(x.UserName, search)
                             || Contains(x.Email, search))
                    .ToList();
            }

            if (status == "active")
            {
                values = values.Where(x => x.AppUserStatus).ToList();
            }
            else if (status == "passive")
            {
                values = values.Where(x => !x.AppUserStatus).ToList();
            }

            var turkish = StringComparer.Create(new CultureInfo("tr-TR"), true);

            values = sort switch
            {
                "name_desc" => values.OrderByDescending(x => x.Name, turkish).ToList(),
                "username" => values.OrderBy(x => x.UserName).ToList(),
                "email" => values.OrderBy(x => x.Email).ToList(),
                _ => values.OrderBy(x => x.Name, turkish).ToList()
            };

            ViewBag.Admins = values.Where(x => adminIds.Contains(x.Id)).ToList();
            var users = values.Where(x => !adminIds.Contains(x.Id)).ToList();

            var totalPages = Math.Max(1, (int)Math.Ceiling(users.Count / (double)PageSize));
            page = Math.Clamp(page, 1, totalPages);

            ViewBag.Search = search;
            ViewBag.Status = status;
            ViewBag.Sort = sort;
            ViewBag.Page = page;
            ViewBag.TotalPages = totalPages;
            ViewBag.UserCount = users.Count;
            ViewBag.TotalCount = allUsers.Count;
            ViewBag.AdminCount = adminIds.Count;
            ViewBag.ActiveCount = allUsers.Count(x => x.AppUserStatus);
            ViewBag.PassiveCount = allUsers.Count(x => !x.AppUserStatus);

            return View(users.Skip((page - 1) * PageSize).Take(PageSize).ToList());
        }

        private static bool Contains(string? text, string search)
        {
            return text != null && new CultureInfo("tr-TR").CompareInfo
                .IndexOf(text, search.Trim(), CompareOptions.IgnoreCase) >= 0;
        }

        [HttpGet]
        public IActionResult CreateUser()
        {
            return View(new CreateUserModel());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> CreateUser(CreateUserModel model)
        {
            if (!ModelState.IsValid)
            {
                return View(model);
            }

            var user = new AppUser
            {
                Name = model.Name,
                UserName = model.UserName,
                Email = model.Email,
                AppUserStatus = model.AppUserStatus
            };

            var result = await _userManager.CreateAsync(user, model.Password);

            if (!result.Succeeded)
            {
                AddErrors(result);
                return View(model);
            }

            return RedirectToAction("UserList");
        }

        [HttpGet]
        public IActionResult CreateAdmin()
        {
            return View(new CreateUserModel());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> CreateAdmin(CreateUserModel model)
        {
            if (!ModelState.IsValid)
            {
                return View(model);
            }

            if (!await _roleManager.RoleExistsAsync(AdminRole))
            {
                await _roleManager.CreateAsync(new IdentityRole(AdminRole));
            }

            var user = new AppUser
            {
                Name = model.Name,
                UserName = model.UserName,
                Email = model.Email,
                EmailConfirmed = true,
                AppUserStatus = model.AppUserStatus
            };

            var result = await _userManager.CreateAsync(user, model.Password);

            if (result.Succeeded)
            {
                result = await _userManager.AddToRoleAsync(user, AdminRole);
            }

            if (!result.Succeeded)
            {
                AddErrors(result);
                return View(model);
            }

            return RedirectToAction("UserList");
        }

        [HttpGet]
        public async Task<IActionResult> UpdateUser(string id)
        {
            var user = await _userManager.FindByIdAsync(id);

            if (user == null)
                return NotFound();

            var model = new UpdateUserModel
            {
                Id = user.Id,
                Name = user.Name,
                UserName = user.UserName ?? string.Empty,
                Email = user.Email ?? string.Empty,
                AppUserStatus = user.AppUserStatus
            };

            return View(model);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> UpdateUser(UpdateUserModel model)
        {
            if (!ModelState.IsValid)
            {
                return View(model);
            }

            var user = await _userManager.FindByIdAsync(model.Id);

            if (user == null)
                return NotFound();

            user.Name = model.Name;
            user.UserName = model.UserName;
            user.Email = model.Email;
            user.AppUserStatus = model.AppUserStatus;

            var result = await _userManager.UpdateAsync(user);

            if (!result.Succeeded)
            {
                AddErrors(result);
                return View(model);
            }

            return RedirectToAction("UserList");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteUser(string id)
        {
            var user = await _userManager.FindByIdAsync(id);

            if (user == null)
                return NotFound();

            await _userManager.DeleteAsync(user);

            return RedirectToAction("UserList");
        }

        private void AddErrors(IdentityResult result)
        {
            foreach (var error in result.Errors)
            {
                var message = _localizer["Identity_" + error.Code];

                ModelState.AddModelError(string.Empty, message.ResourceNotFound ? error.Description : message.Value);
            }
        }
    }
}
