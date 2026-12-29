using CineVerse.EntityLayer.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace CineVerse.DataAccessLayer.Context
{
    public class CineverseContext
        : IdentityDbContext<AppUser, IdentityRole, string>
    {
        public CineverseContext(
            DbContextOptions<CineverseContext> options)
            : base(options)
        {
        }

        public DbSet<Actor> Actors => Set<Actor>();
        public DbSet<AppUser> AppUsers => Set<AppUser>();
        public DbSet<Genre> Genres => Set<Genre>();
        public DbSet<Movie> Movies => Set<Movie>();
        public DbSet<MovieActor> MovieActors => Set<MovieActor>();
        public DbSet<Review> Reviews => Set<Review>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<AppUser>(entity =>
            {
                entity.ToTable("AppUser");

                entity.HasKey(x => x.Id);

                entity.Property(x => x.Id)
                    .HasColumnName("AppUserId")
                    .HasMaxLength(450);

                entity.Property(x => x.AppUserStatus)
                    .HasDefaultValue(true);
            });

            modelBuilder.Entity<Movie>()
                .HasOne(x => x.Genre)
                .WithMany(x => x.Movies)
                .HasForeignKey(x => x.GenreId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<MovieActor>()
                .HasOne(x => x.Movie)
                .WithMany(x => x.MovieActors)
                .HasForeignKey(x => x.MovieId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<MovieActor>()
                .HasOne(x => x.Actor)
                .WithMany(x => x.MovieActors)
                .HasForeignKey(x => x.ActorId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<MovieActor>()
                .HasIndex(x => new { x.MovieId, x.ActorId })
                .IsUnique();

            modelBuilder.Entity<Review>()
                .HasOne(x => x.Movie)
                .WithMany(x => x.Reviews)
                .HasForeignKey(x => x.MovieId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Review>()
                .HasOne(x => x.AppUser)
                .WithMany(x => x.Reviews)
                .HasForeignKey(x => x.AppUserId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Review>()
                .HasIndex(x => new { x.MovieId, x.AppUserId })
                .IsUnique();

            modelBuilder.Entity<Review>()
                .Property(x => x.AppUserId)
                .HasMaxLength(450)
                .IsRequired();

            modelBuilder.Entity<Movie>(entity =>
            {
                entity.Property(x => x.MovieSlug)
                    .HasMaxLength(250)
                    .IsRequired();

                entity.HasIndex(x => x.MovieSlug)
                    .IsUnique();
            });
        }
    }
}