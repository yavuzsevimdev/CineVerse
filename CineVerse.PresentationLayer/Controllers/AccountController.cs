using CineVerse.EntityLayer.Entities;
using CineVerse.PresentationLayer.Models.Account;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace CineVerse.PresentationLayer.Controllers
{
    public class AccountController : Controller
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;

        public AccountController(UserManager<AppUser> userManager, SignInManager<AppUser> signInManager)
        {
            _userManager = userManager;
            _signInManager = signInManager;
        }

        [AllowAnonymous]
        [HttpGet]
        public IActionResult Register(string? returnUrl = null)
        {
            return View(new RegisterModel
            {
                ReturnUrl = returnUrl
            });
        }

        [AllowAnonymous]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Register(RegisterModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            var email = model.Email.Trim();

            var existingUser = await _userManager.FindByEmailAsync(email);

            if (existingUser != null)
            {
                ModelState.AddModelError(nameof(model.Email), "Bu e-posta adresi zaten kullanılıyor.");

                return View(model);
            }

            var user = new AppUser
            {
                Name = model.Name.Trim(),
                Email = email,
                UserName = email,
                AppUserStatus = true
            };

            var result = await _userManager.CreateAsync(user, model.Password);

            if (!result.Succeeded)
            {
                foreach (var error in result.Errors)
                {
                    ModelState.AddModelError(string.Empty, GetIdentityErrorMessage(error));
                }

                return View(model);
            }

            await _signInManager.SignInAsync(user, isPersistent: false);

            return RedirectToLocal(model.ReturnUrl);
        }

        [AllowAnonymous]
        [HttpGet]
        public IActionResult Login(string? returnUrl = null)
        {
            return View(new LoginModel
            {
                ReturnUrl = returnUrl
            });
        }

        [AllowAnonymous]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginModel model)
        {
            if (!ModelState.IsValid)
                return View(model);

            var email = model.Email.Trim();

            var user = await _userManager.FindByEmailAsync(email);

            if (user == null || !user.AppUserStatus)
            {
                ModelState.AddModelError(string.Empty, "E-posta adresi veya şifre hatalı.");

                return View(model);
            }

            var result = await _signInManager.PasswordSignInAsync(
                user,
                model.Password,
                model.RememberMe,
                lockoutOnFailure: true);

            if (result.Succeeded)
            {
                return RedirectToLocal(model.ReturnUrl);
            }

            if (result.IsLockedOut)
            {
                ModelState.AddModelError(string.Empty, "Çok fazla başarısız giriş denemesi. Lütfen daha sonra tekrar deneyiniz.");
            }
            else
            {
                ModelState.AddModelError(
                    string.Empty,
                    "E-posta adresi veya şifre hatalı.");
            }

            return View(model);
        }

        [Authorize]
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Logout()
        {
            await _signInManager.SignOutAsync();

            return RedirectToAction("Index", "Home");
        }

        [AllowAnonymous]
        [HttpGet]
        public IActionResult AccessDenied()
        {
            return View();
        }

        private IActionResult RedirectToLocal(string? returnUrl)
        {
            if (!string.IsNullOrWhiteSpace(returnUrl) &&
                Url.IsLocalUrl(returnUrl))
            {
                return LocalRedirect(returnUrl);
            }

            return RedirectToAction("Index", "Home");
        }

        private static string GetIdentityErrorMessage(IdentityError error)
        {
            return error.Code switch
            {
                "DuplicateEmail" => "Bu e-posta adresi zaten kullanılıyor.",

                "DuplicateUserName" => "Bu kullanıcı adı zaten kullanılıyor.",

                "PasswordTooShort" => "Şifre en az 8 karakter olmalıdır.",

                "PasswordRequiresDigit" => "Şifreniz en az bir rakam içermelidir.",

                "PasswordRequiresUpper" => "Şifreniz en az bir büyük harf içermelidir.",

                "PasswordRequiresLower" => "Şifreniz en az bir küçük harf içermelidir.",

                _ => error.Description
            };
        }
    }
}