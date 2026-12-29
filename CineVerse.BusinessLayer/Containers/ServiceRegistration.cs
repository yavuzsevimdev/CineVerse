using CineVerse.BusinessLayer.Abstract;
using CineVerse.BusinessLayer.Concrete;
using CineVerse.BusinessLayer.ValidationRules;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.EntityFramework;
using CineVerse.DataAccessLayer.Repositories;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace CineVerse.BusinessLayer.Containers
{
    public static class ServiceRegistration
    {
        public static void AddCineVerseServices(this IServiceCollection services, string connectionString)
        {
            services.AddDbContext<CineverseContext>(options => options.UseSqlServer(connectionString));

            services.AddScoped(typeof(IGenericDal<>), typeof(GenericRepository<>));

            // Actor
            services.AddScoped<IActorDal, EfActorDal>();
            services.AddScoped<IActorService, ActorManager>();

            // AppUser
            services.AddScoped<IAppUserDal, EfAppUserDal>();
            services.AddScoped<IAppUserService, AppUserManager>();

            // Genre
            services.AddScoped<IGenreDal, EfGenreDal>();
            services.AddScoped<IGenreService, GenreManager>();

            // Movie
            services.AddScoped<IMovieDal, EfMovieDal>();
            services.AddScoped<IMovieService, MovieManager>();

            // MovieActor
            services.AddScoped<IMovieActorDal, EfMovieActorDal>();
            services.AddScoped<IMovieActorService, MovieActorManager>();

            // Review
            services.AddScoped<IReviewDal, EfReviewDal>();
            services.AddScoped<IReviewService, ReviewManager>();

            services.AddScoped<IValidator<Genre>, GenreValidator>();
            services.AddScoped<IValidator<Actor>, ActorValidator>();
            services.AddScoped<IValidator<Review>, ReviewValidator>();
            services.AddScoped<IValidator<AppUser>, AppUserValidator>(); 
            services.AddScoped<IValidator<Genre>, GenreValidator>();
            services.AddScoped<IValidator<Movie>, MovieValidator>();


            // AI Movie Insights
            services.AddScoped<IMovieAIInsightsService, MovieAIInsightsManager>();
        }
    }
}
 