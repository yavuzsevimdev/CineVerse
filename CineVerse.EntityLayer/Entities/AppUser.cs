using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations.Schema;

namespace CineVerse.EntityLayer.Entities
{
    public class AppUser : IdentityUser
    {
        [NotMapped]
        public string AppUserId
        {
            get => Id;
            set => Id = value;
        }

        public string Name { get; set; } = string.Empty;

        public bool AppUserStatus { get; set; } = true;

        public List<Review> Reviews { get; set; } = new();
    }
}