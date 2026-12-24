using CineVerse.BusinessLayer.Abstract;
using CineVerse.BusinessLayer.Concrete;
using CineVerse.BusinessLayer.ValidationRules;
using CineVerse.DataAccessLayer.Abstract;
using CineVerse.DataAccessLayer.Context;
using CineVerse.DataAccessLayer.EntityFramework;
using CineVerse.EntityLayer.Entities;
using FluentValidation;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Collections.Generic;
using System.Text;

namespace CineVerse.BusinessLayer.Containers
{
    public static class ServiceRegistration
    {
        public static void AddCineVerseServices(this IServiceCollection services)
        {
            services.AddDbContext<CineverseContext>();

            services.AddScoped<IActorDal, EfActorDal>();
            services.AddScoped<IActorService, ActorManager>();

            services.AddScoped<IGenreDal, EfGenreDal>();
            services.AddScoped<IGenreService, GenreManager>();

            services.AddScoped<IMovieDal, EfMovieDal>();
            services.AddScoped<IMovieService, MovieManager>();

            services.AddScoped<IReviewDal, EfReviewDal>();
            services.AddScoped<IReviewService, ReviewManager>();

            services.AddScoped<IValidator<Genre>, CategoryValidator>();

        }
    }
}
