using System.ComponentModel.DataAnnotations;

namespace CineVerse.PresentationLayer.Areas.Admin.Models.Shared
{
    public class MovieCastInputModel
    {
        [Range(1, int.MaxValue)]
        public int ActorId { get; set; }

        [StringLength(100)]
        public string CharacterName { get; set; } = string.Empty;

        [Range(0, 500)]
        public int CastOrder { get; set; } = 1;

        public bool IsLeadingRole { get; set; }
    }
}
