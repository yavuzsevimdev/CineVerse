
'use strict';

/* =========================================================
   01. SAMPLE DATA – replace with a DTO list from the API/DB.
   Each record follows the MovieDto shape documented below.
   ========================================================= */
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

/**
 * MovieDto factory. Raw records use short image/trailer keys; this
 * function returns the full DTO shape the UI consumes:
 * { id, title, originalTitle, slug, posterUrl, backdropUrl, description,
 *   releaseYear, releaseDate, imdbRating, duration, genres, director,
 *   country, language, ageRating, quality, popularity, isTrending,
 *   isAwardWinning, isFeatured, trailerUrl, tags }
 * backdropUrl / trailerUrl may be null (UI degrades gracefully).
 */
function createMovie(raw) {
    return {
        id: raw.id,
        title: raw.title,
        originalTitle: raw.originalTitle || raw.title,
        slug: raw.id,
        posterUrl: `${TMDB_IMAGE_BASE}/w500/${raw.poster}.jpg`,
        backdropUrl: raw.backdrop ? `${TMDB_IMAGE_BASE}/w1280/${raw.backdrop}.jpg` : null,
        description: raw.description,
        releaseYear: Number(raw.releaseDate.slice(0, 4)),
        releaseDate: raw.releaseDate,
        imdbRating: raw.imdbRating,
        duration: raw.duration,
        genres: raw.genres,
        director: raw.director,
        country: raw.country,
        language: raw.language,
        ageRating: raw.ageRating,
        quality: raw.quality,
        popularity: raw.popularity,
        isTrending: Boolean(raw.isTrending),
        isAwardWinning: Boolean(raw.isAwardWinning),
        isFeatured: Boolean(raw.isFeatured),
        trailerUrl: raw.trailer ? `https://www.youtube-nocookie.com/embed/${raw.trailer}` : null,
        tags: raw.tags || []
    };
}

const MOVIES = [
    { id: 'interstellar', title: 'Interstellar', releaseDate: '2014-11-07', imdbRating: 8.7, duration: 169, genres: ['Science Fiction', 'Adventure', 'Drama'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 96, isTrending: true, isAwardWinning: true, isFeatured: true, poster: 'gEU2QniE6E77NI6lCU6MxlNBvIx', backdrop: 'xJHokMbljvjADYdit5fK5VQsXEG', trailer: 'zSWdZVtXT7E', tags: ['mind-bending', 'blockbuster', 'emotional'], description: 'As Earth slowly becomes uninhabitable, a former NASA pilot leads a crew through a wormhole in search of a new home for humanity.' },
    { id: 'inception', title: 'Inception', releaseDate: '2010-07-16', imdbRating: 8.8, duration: 148, genres: ['Science Fiction', 'Action', 'Thriller'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 95, isTrending: true, isAwardWinning: true, isFeatured: true, poster: 'ljsZTbVsrQSqZgWeep2B1QiDKuh', backdrop: 's3TBrRGB1iav7gFOCNx3H31MoES', trailer: 'YoHD9XEInc0', tags: ['mind-bending', 'twist', 'blockbuster'], description: 'A thief who steals secrets from inside people\'s dreams gets one last job: planting an idea deep in a target\'s subconscious.' },
    { id: 'the-dark-knight', title: 'The Dark Knight', releaseDate: '2008-07-18', imdbRating: 9.0, duration: 152, genres: ['Action', 'Crime', 'Drama'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 94, isTrending: false, isAwardWinning: true, isFeatured: true, poster: 'qJ2tW6WMUDux911r6m7haRef0WH', backdrop: 'nMKdUUepR0i5zn0y1T4CsSB5chy', trailer: 'EXeTwQWrcwY', tags: ['blockbuster', 'psychological'], description: 'Batman, Lieutenant Gordon and DA Harvey Dent take on Gotham\'s mob, until the Joker arrives with a plan to plunge the city into chaos.' },
    { id: 'oppenheimer', title: 'Oppenheimer', releaseDate: '2023-07-21', imdbRating: 8.3, duration: 180, genres: ['Drama'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 92, isTrending: true, isAwardWinning: true, isFeatured: true, poster: '8Gxv8gSFCU0XGDykEGv7zR1n2ua', backdrop: 'fm6KqXpk3M2HVveHwCrBSSBaO0V', trailer: 'uYPbbksJxIg', tags: ['history', 'epic'], description: 'The story of physicist J. Robert Oppenheimer, the Manhattan Project and the moral weight of creating the atomic bomb.' },
    { id: 'dune', title: 'Dune', releaseDate: '2021-10-22', imdbRating: 8.0, duration: 155, genres: ['Science Fiction', 'Adventure'], director: 'Denis Villeneuve', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 86, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'd5NXSklXo0qyIYkgV94XAgMIckC', backdrop: 'jYEW5xZkZk2WTrdbMGAPFuBqbDc', trailer: '8g18jFHCLXk', tags: ['blockbuster', 'epic'], description: 'Young Paul Atreides travels to Arrakis, the most dangerous planet in the universe, as forces battle for its priceless spice.' },
    { id: 'dune-part-two', title: 'Dune: Part Two', releaseDate: '2024-03-01', imdbRating: 8.5, duration: 166, genres: ['Science Fiction', 'Adventure'], director: 'Denis Villeneuve', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 97, isTrending: true, isAwardWinning: true, isFeatured: true, poster: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ', backdrop: 'xOMo8BRK7PfcJv9JCnx7s5hj0PX', trailer: 'Way9Dexny3w', tags: ['blockbuster', 'epic'], description: 'Paul Atreides unites with Chani and the Fremen on a path of revenge, facing a choice between love and the fate of the universe.' },
    { id: 'the-batman', title: 'The Batman', releaseDate: '2022-03-04', imdbRating: 7.8, duration: 176, genres: ['Crime', 'Mystery', 'Thriller'], director: 'Matt Reeves', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 88, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '74xTEgt7R36Fpooo50r9T25onhq', backdrop: 'b0PlSFdDwbyK0cf5RxwDpaOJQvQ', trailer: 'mqqft2x_Aa4', tags: ['blockbuster', 'dark'], description: 'In his second year as a vigilante, Batman follows a serial killer\'s cryptic clues into the corrupt heart of Gotham City.' },
    { id: 'joker', title: 'Joker', releaseDate: '2019-10-04', imdbRating: 8.4, duration: 122, genres: ['Crime', 'Thriller', 'Drama'], director: 'Todd Phillips', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 89, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'udDclJoHjfjb8Ekgsd4FDteOkCU', backdrop: 'n6bUvigpRFqSwmPp1m2YADdbRBc', trailer: 'zAGVQLHvwOY', tags: ['psychological', 'dark'], description: 'Ignored and mistreated by society, struggling comedian Arthur Fleck slowly descends into madness on the streets of Gotham.' },
    { id: 'the-shawshank-redemption', title: 'The Shawshank Redemption', releaseDate: '1994-09-23', imdbRating: 9.3, duration: 142, genres: ['Drama', 'Crime'], director: 'Frank Darabont', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 90, isTrending: false, isAwardWinning: false, isFeatured: true, poster: '9cqNxx0GxF0bflZmeSMuL5tnGzr', backdrop: 'kXfqcdQKsToO0OUXHcrrNCHDBzO', trailer: null, tags: ['emotional'], description: 'Sentenced to life for a crime he didn\'t commit, banker Andy Dufresne finds friendship and quiet hope inside Shawshank prison.' },
    { id: 'the-godfather', title: 'The Godfather', releaseDate: '1972-03-24', imdbRating: 9.2, duration: 175, genres: ['Crime', 'Drama'], director: 'Francis Ford Coppola', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 87, isTrending: false, isAwardWinning: true, isFeatured: true, poster: '3bhkrj58Vtu7enYsRolD1fZdja1', backdrop: 'tmU7GeKVybMWFButWEGl2M4GeiP', trailer: null, tags: ['epic'], description: 'The aging patriarch of a crime dynasty hands control of his empire to his reluctant youngest son, Michael Corleone.' },
    { id: 'fight-club', title: 'Fight Club', releaseDate: '1999-10-15', imdbRating: 8.8, duration: 139, genres: ['Drama', 'Thriller'], director: 'David Fincher', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 88, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK', backdrop: 'hZkgoQYus5vegHoetLkCJzb17zJ', trailer: null, tags: ['mind-bending', 'twist', 'psychological'], description: 'An insomniac office worker and a reckless soap salesman start an underground fight club that grows into something far more dangerous.' },
    { id: 'the-prestige', title: 'The Prestige', releaseDate: '2006-10-20', imdbRating: 8.5, duration: 130, genres: ['Drama', 'Mystery', 'Science Fiction'], director: 'Christopher Nolan', country: 'United Kingdom', language: 'English', ageRating: 'PG-13', quality: 'Full HD', popularity: 82, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'tRNlZbgNCNOpLpbPEz5L8G8A0JN', backdrop: null, trailer: null, tags: ['mind-bending', 'twist'], description: 'Two rival magicians in Victorian London wage an obsessive war to create the ultimate illusion, whatever the cost.' },
    { id: 'shutter-island', title: 'Shutter Island', releaseDate: '2010-02-19', imdbRating: 8.2, duration: 138, genres: ['Mystery', 'Thriller', 'Drama'], director: 'Martin Scorsese', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 84, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '4GDy0PHYX3VRXUtwK5ysFbg3kEx', backdrop: null, trailer: null, tags: ['mind-bending', 'twist', 'psychological'], description: 'A U.S. Marshal investigates the disappearance of a patient from a remote hospital for the criminally insane.' },
    { id: 'gladiator', title: 'Gladiator', releaseDate: '2000-05-05', imdbRating: 8.5, duration: 155, genres: ['Action', 'Adventure', 'Drama'], director: 'Ridley Scott', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 85, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'ty8TGRuvJLPUmAR1H1nRIsgwvim', backdrop: null, trailer: null, tags: ['epic', 'blockbuster'], description: 'Betrayed and enslaved, Roman general Maximus rises through the arena to seek vengeance against a corrupt emperor.' },
    { id: 'gladiator-ii', title: 'Gladiator II', releaseDate: '2024-11-22', imdbRating: 6.6, duration: 148, genres: ['Action', 'Adventure', 'Drama'], director: 'Ridley Scott', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 83, isTrending: true, isAwardWinning: false, isFeatured: false, poster: '2cxhvwyEwRlysAmRH4iodkvo0z5', backdrop: 'euYIwmwkmz95mnXvufEmbL6ovhZ', trailer: '4rgYUipGJNo', tags: ['epic', 'blockbuster'], description: 'Years after Maximus, Lucius is forced into the Colosseum and must find the strength to restore Rome\'s lost glory.' },
    { id: 'the-matrix', title: 'The Matrix', releaseDate: '1999-03-31', imdbRating: 8.7, duration: 136, genres: ['Action', 'Science Fiction'], director: 'Lana Wachowski, Lilly Wachowski', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 89, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'f89U3ADr1oiB1s9GkdPOEpXUk5H', backdrop: 'fNG7i7RqMErkcqhohV2a6cV1Ehy', trailer: 'vKQi3bBA1y8', tags: ['mind-bending', 'blockbuster'], description: 'A hacker discovers that reality is a simulation and joins a rebellion against the machines that control it.' },
    { id: 'forrest-gump', title: 'Forrest Gump', releaseDate: '1994-07-06', imdbRating: 8.8, duration: 142, genres: ['Comedy', 'Drama', 'Romance'], director: 'Robert Zemeckis', country: 'United States', language: 'English', ageRating: 'PG-13', quality: 'Full HD', popularity: 86, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'arw2vcBveWOVZr6pxd9XTd1TdQa', backdrop: null, trailer: null, tags: ['feel-good', 'emotional'], description: 'A kind-hearted man with a simple outlook drifts through decades of American history while never forgetting his first love.' },
    { id: 'parasite', title: 'Parasite', originalTitle: '기생충 (Gisaengchung)', releaseDate: '2019-05-30', imdbRating: 8.5, duration: 132, genres: ['Thriller', 'Comedy', 'Drama'], director: 'Bong Joon Ho', country: 'South Korea', language: 'Korean', ageRating: 'R', quality: '4K UHD', popularity: 87, isTrending: false, isAwardWinning: true, isFeatured: true, poster: '7IiTTgloJzvGI1TAYymCfbfl3vT', backdrop: 'TU9NIjwzjoKPwQHoHshkFcQUCG', trailer: null, tags: ['twist', 'psychological', 'hidden-gem'], description: 'A poor family schemes its way into the household of a wealthy one, until an unexpected discovery changes everything.' },
    { id: 'whiplash', title: 'Whiplash', releaseDate: '2014-10-10', imdbRating: 8.5, duration: 107, genres: ['Drama'], director: 'Damien Chazelle', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 80, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '7fn624j5lj3xTme2SgiLCeuedmO', backdrop: null, trailer: '7d_jQycdQGo', tags: ['psychological', 'hidden-gem'], description: 'An ambitious young drummer is pushed to his limits by a ruthless instructor who will stop at nothing to find greatness.' },
    { id: 'pulp-fiction', title: 'Pulp Fiction', releaseDate: '1994-10-14', imdbRating: 8.9, duration: 154, genres: ['Crime', 'Thriller'], director: 'Quentin Tarantino', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 88, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'd5iIlFn5s0ImszYzBPb8JPIfbXD', backdrop: 'suaEOtk1N1sgg2MTM7oZd2cfVp3', trailer: null, tags: ['classic'], description: 'Hitmen, a boxer, a gangster\'s wife and a pair of diner robbers collide in interlocking tales of Los Angeles crime.' },
    { id: 'the-green-mile', title: 'The Green Mile', releaseDate: '1999-12-10', imdbRating: 8.6, duration: 189, genres: ['Fantasy', 'Drama', 'Crime'], director: 'Frank Darabont', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 81, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '8VG8fDNiy50H4FedGwdSVUPoaJe', backdrop: null, trailer: null, tags: ['emotional'], description: 'A death-row guard in 1930s Louisiana discovers that a gentle inmate possesses a mysterious and miraculous gift.' },
    { id: 'lotr-fellowship-of-the-ring', title: 'The Lord of the Rings: The Fellowship of the Ring', releaseDate: '2001-12-19', imdbRating: 8.9, duration: 178, genres: ['Adventure', 'Fantasy', 'Action'], director: 'Peter Jackson', country: 'New Zealand', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 90, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '6oom5QYQ2yQTMJIbnvbkBL9cHo6', backdrop: null, trailer: null, tags: ['epic', 'blockbuster'], description: 'A humble hobbit and eight companions set out on a perilous quest to destroy the One Ring before it falls into the hands of Sauron.' },
    { id: 'lotr-the-two-towers', title: 'The Lord of the Rings: The Two Towers', releaseDate: '2002-12-18', imdbRating: 8.8, duration: 179, genres: ['Adventure', 'Fantasy', 'Action'], director: 'Peter Jackson', country: 'New Zealand', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 87, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '5VTN0pR8gcqV3EPUHHfMGmJYN9L', backdrop: null, trailer: null, tags: ['epic', 'blockbuster'], description: 'As the Fellowship breaks apart, Frodo and Sam head for Mordor while their friends defend Rohan against Saruman\'s army.' },
    { id: 'lotr-the-return-of-the-king', title: 'The Lord of the Rings: The Return of the King', releaseDate: '2003-12-17', imdbRating: 9.0, duration: 201, genres: ['Adventure', 'Fantasy', 'Action'], director: 'Peter Jackson', country: 'New Zealand', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 91, isTrending: false, isAwardWinning: true, isFeatured: true, poster: 'rCzpDGLbOoPwLjy3OAm5NUPOTrC', backdrop: 'lXhgCODAbBXL5buk9yEmTpOoOgR', trailer: null, tags: ['epic', 'blockbuster'], description: 'Gondor faces Sauron\'s final assault as Frodo and Sam make their last desperate climb toward Mount Doom.' },
    { id: 'the-silence-of-the-lambs', title: 'The Silence of the Lambs', releaseDate: '1991-02-14', imdbRating: 8.6, duration: 118, genres: ['Crime', 'Thriller', 'Horror'], director: 'Jonathan Demme', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 82, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'uS9m8OBk1A8eM9I042bx8XXpqAq', backdrop: null, trailer: null, tags: ['psychological'], description: 'An FBI trainee seeks the help of imprisoned cannibal Dr. Hannibal Lecter to catch another serial killer.' },
    { id: 'se7en', title: 'Se7en', releaseDate: '1995-09-22', imdbRating: 8.6, duration: 127, genres: ['Crime', 'Mystery', 'Thriller'], director: 'David Fincher', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 84, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '6yoghtyTpznpBik8EngEmJskVUO', backdrop: null, trailer: null, tags: ['twist', 'psychological', 'dark'], description: 'Two detectives hunt a methodical killer who builds each murder around one of the seven deadly sins.' },
    { id: 'prisoners', title: 'Prisoners', releaseDate: '2013-09-20', imdbRating: 8.1, duration: 153, genres: ['Crime', 'Mystery', 'Thriller'], director: 'Denis Villeneuve', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 78, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'uhviyknTT5cEQXbn6vWIqfM4vGm', backdrop: null, trailer: 'bpXfcTF6iVk', tags: ['twist', 'psychological', 'hidden-gem'], description: 'When his daughter goes missing, a desperate father takes the law into his own hands as a detective races to find the truth.' },
    { id: 'arrival', title: 'Arrival', releaseDate: '2016-11-11', imdbRating: 7.9, duration: 116, genres: ['Science Fiction', 'Drama', 'Mystery'], director: 'Denis Villeneuve', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 80, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'x2FJsf1ElAgr63Y3PNPtJrcmpoe', backdrop: null, trailer: 'tFMo3UJ4B4g', tags: ['mind-bending', 'twist', 'emotional'], description: 'A linguist races to understand the language of mysterious alien visitors before global tensions boil over into war.' },
    { id: 'blade-runner-2049', title: 'Blade Runner 2049', releaseDate: '2017-10-06', imdbRating: 8.0, duration: 164, genres: ['Science Fiction', 'Drama', 'Mystery'], director: 'Denis Villeneuve', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 81, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'gajva2L0rPYkEWjzgFlBXCAVBE5', backdrop: 'ilRyazdMJwN05exqhwK4tMKBYZs', trailer: 'gCcx85zbxz4', tags: ['mind-bending'], description: 'A new blade runner unearths a long-buried secret that could plunge what remains of society into chaos.' },
    { id: 'mad-max-fury-road', title: 'Mad Max: Fury Road', releaseDate: '2015-05-15', imdbRating: 8.1, duration: 120, genres: ['Action', 'Adventure', 'Science Fiction'], director: 'George Miller', country: 'Australia', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 85, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'hA2ple9q4qnwxp3hKVNhroipsir', backdrop: null, trailer: 'hEJnMQG9ev8', tags: ['blockbuster'], description: 'In a post-apocalyptic wasteland, Max teams up with the rebel Furiosa to flee a tyrant across the desert in a war rig.' },
    { id: 'the-wolf-of-wall-street', title: 'The Wolf of Wall Street', releaseDate: '2013-12-25', imdbRating: 8.2, duration: 180, genres: ['Crime', 'Comedy', 'Drama'], director: 'Martin Scorsese', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 84, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '34m2tygAYBGqA9MXKhRDtzYd4MR', backdrop: null, trailer: null, tags: [], description: 'The wild rise and fall of stockbroker Jordan Belfort, whose excess and fraud made him a Wall Street legend.' },
    { id: 'titanic', title: 'Titanic', releaseDate: '1997-12-19', imdbRating: 7.9, duration: 194, genres: ['Drama', 'Romance'], director: 'James Cameron', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 86, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '9xjZS2rlVxm8SFx8kPC3aIGCOYQ', backdrop: null, trailer: null, tags: ['emotional', 'epic', 'blockbuster'], description: 'A young aristocrat and a penniless artist fall in love aboard the doomed maiden voyage of the RMS Titanic.' },
    { id: 'avatar', title: 'Avatar', releaseDate: '2009-12-18', imdbRating: 7.9, duration: 162, genres: ['Science Fiction', 'Adventure', 'Action', 'Fantasy'], director: 'James Cameron', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 87, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'kyeqWdyUXW608qlYkRqosgbbJyK', backdrop: 'vL5LR6WdxWPjLPFRLe133jXWsh5', trailer: null, tags: ['blockbuster', 'epic'], description: 'A paraplegic Marine on the moon Pandora is torn between following orders and protecting the world he has come to love.' },
    { id: 'avatar-the-way-of-water', title: 'Avatar: The Way of Water', releaseDate: '2022-12-16', imdbRating: 7.5, duration: 192, genres: ['Science Fiction', 'Adventure', 'Action'], director: 'James Cameron', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 88, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 't6HIqrRAclMCA60NsSmeqe9RmNV', backdrop: 's16H6tpK2utvwDtzZ8Qy4qm5Emw', trailer: 'd9MyW72ELq0', tags: ['blockbuster', 'epic'], description: 'Jake Sully and Neytiri\'s family seek refuge with the ocean clans of Pandora when an old threat returns.' },
    { id: 'coco', title: 'Coco', releaseDate: '2017-11-22', imdbRating: 8.4, duration: 105, genres: ['Animation', 'Fantasy', 'Comedy'], director: 'Lee Unkrich', country: 'United States', language: 'English', ageRating: 'PG', quality: '4K UHD', popularity: 83, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'gGEsBPAijhVUFoiNpgZXqRVWJt2', backdrop: null, trailer: null, tags: ['feel-good', 'emotional', 'family'], description: 'An aspiring young musician journeys into the colorful Land of the Dead to uncover his family\'s hidden history.' },
    { id: 'soul', title: 'Soul', releaseDate: '2020-12-25', imdbRating: 8.0, duration: 100, genres: ['Animation', 'Comedy', 'Fantasy'], director: 'Pete Docter', country: 'United States', language: 'English', ageRating: 'PG', quality: '4K UHD', popularity: 76, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'hm58Jw4Lw8OIeECIq5qyPYhAeRJ', backdrop: null, trailer: null, tags: ['feel-good', 'emotional', 'family'], description: 'A jazz-loving music teacher finds himself in the realm of souls and must help a reluctant soul discover her spark.' },
    { id: 'inside-out', title: 'Inside Out', releaseDate: '2015-06-19', imdbRating: 8.1, duration: 95, genres: ['Animation', 'Comedy', 'Drama'], director: 'Pete Docter', country: 'United States', language: 'English', ageRating: 'PG', quality: '4K UHD', popularity: 79, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '2H1TmgdfNtsKlU9jKdeNyYL5y8T', backdrop: null, trailer: null, tags: ['feel-good', 'family'], description: 'Joy, Sadness, Anger, Fear and Disgust steer an 11-year-old girl through a difficult move to a new city.' },
    { id: 'top-gun-maverick', title: 'Top Gun: Maverick', releaseDate: '2022-05-27', imdbRating: 8.2, duration: 131, genres: ['Action', 'Drama'], director: 'Joseph Kosinski', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 91, isTrending: true, isAwardWinning: true, isFeatured: true, poster: '62HCnUTziyWcpDaBO2i1DX17ljH', backdrop: 'AaV1YIdWKnjAIAOe8UUKBFm327v', trailer: 'giXco2jaZ_4', tags: ['blockbuster', 'feel-good'], description: 'After thirty years of service, Pete "Maverick" Mitchell trains a new generation of elite pilots for a near-impossible mission.' },
    { id: '1917', title: '1917', releaseDate: '2019-12-25', imdbRating: 8.2, duration: 119, genres: ['Drama', 'Action'], director: 'Sam Mendes', country: 'United Kingdom', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 79, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'iZf0KyrE25z1sage4SYFLCCrMi9', backdrop: null, trailer: 'YqNYrYUiMfg', tags: ['epic', 'history'], description: 'Two young British soldiers race across enemy territory to deliver a message that could save 1,600 lives.' },
    { id: 'the-departed', title: 'The Departed', releaseDate: '2006-10-06', imdbRating: 8.5, duration: 151, genres: ['Crime', 'Thriller', 'Drama'], director: 'Martin Scorsese', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 82, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'nT97ifVT2J1yMQmeq20Qblg61T', backdrop: null, trailer: null, tags: ['twist'], description: 'An undercover cop and a mole inside the Boston police race to uncover each other\'s identity.' },
    { id: 'django-unchained', title: 'Django Unchained', releaseDate: '2012-12-25', imdbRating: 8.5, duration: 165, genres: ['Drama', 'Action'], director: 'Quentin Tarantino', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 83, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '7oWY8VDWW7thTzWh3OKYRkWUlD5', backdrop: null, trailer: null, tags: [], description: 'A freed slave teams up with a German bounty hunter to rescue his wife from a brutal Mississippi plantation owner.' },
    { id: 'the-truman-show', title: 'The Truman Show', releaseDate: '1998-06-05', imdbRating: 8.2, duration: 103, genres: ['Comedy', 'Drama', 'Science Fiction'], director: 'Peter Weir', country: 'United States', language: 'English', ageRating: 'PG', quality: 'Full HD', popularity: 78, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'vuza0WqY239yBXOadKlGwJsZJFE', backdrop: null, trailer: null, tags: ['mind-bending', 'hidden-gem'], description: 'An insurance salesman slowly realizes that his entire life is a reality TV show broadcast to the world.' },
    { id: 'deadpool-wolverine', title: 'Deadpool & Wolverine', releaseDate: '2024-07-26', imdbRating: 7.6, duration: 128, genres: ['Action', 'Comedy', 'Science Fiction'], director: 'Shawn Levy', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 90, isTrending: true, isAwardWinning: false, isFeatured: false, poster: '8cdWjvZQUExUUTzyp4t6EDMubfO', backdrop: null, trailer: null, tags: ['blockbuster', 'feel-good'], description: 'A listless Wade Wilson is pulled back into action and teams up with a very reluctant Wolverine to save his universe.' },
    { id: 'inside-out-2', title: 'Inside Out 2', releaseDate: '2024-06-14', imdbRating: 7.6, duration: 96, genres: ['Animation', 'Comedy', 'Adventure'], director: 'Kelsey Mann', country: 'United States', language: 'English', ageRating: 'PG', quality: '4K UHD', popularity: 87, isTrending: true, isAwardWinning: false, isFeatured: false, poster: 'vpnVM9B6NMmQpWeZvzLvDESb2QY', backdrop: null, trailer: null, tags: ['feel-good', 'family'], description: 'Newly a teenager, Riley gets a surprise when Anxiety and a crew of new Emotions move into Headquarters.' },
    { id: 'spider-verse', title: 'Spider-Man: Across the Spider-Verse', releaseDate: '2023-06-02', imdbRating: 8.5, duration: 140, genres: ['Animation', 'Action', 'Adventure', 'Science Fiction'], director: 'Joaquim Dos Santos, Kemp Powers, Justin K. Thompson', country: 'United States', language: 'English', ageRating: 'PG', quality: '4K UHD', popularity: 86, isTrending: true, isAwardWinning: false, isFeatured: false, poster: '8Vt6mWEReuy4Of61Lnj5Xj704m8', backdrop: '4HodYYKEIsGOdinkGi2Ucz6X9i0', trailer: null, tags: ['blockbuster', 'family'], description: 'Miles Morales is catapulted across the Multiverse, where he meets a team of Spider-People with very different ideas about heroism.' },
    { id: 'furiosa', title: 'Furiosa: A Mad Max Saga', releaseDate: '2024-05-24', imdbRating: 7.5, duration: 148, genres: ['Action', 'Adventure', 'Science Fiction'], director: 'George Miller', country: 'Australia', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 80, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'iADOJ8Zymht2JPMoy3R7xceZprc', backdrop: null, trailer: null, tags: ['blockbuster'], description: 'Taken from her home as a child, young Furiosa fights to survive the Wasteland and find her way back.' },
    { id: 'barbie', title: 'Barbie', releaseDate: '2023-07-21', imdbRating: 6.8, duration: 114, genres: ['Comedy', 'Adventure', 'Fantasy'], director: 'Greta Gerwig', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 84, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'iuFNMS8U5cb6xfzi51Dbkovj7vM', backdrop: null, trailer: null, tags: ['feel-good'], description: 'Barbie and Ken leave the perfect world of Barbie Land for the real world, where they learn a few surprising truths.' },
    { id: 'toy-story', title: 'Toy Story', releaseDate: '1995-11-22', imdbRating: 8.3, duration: 81, genres: ['Animation', 'Comedy', 'Adventure'], director: 'John Lasseter', country: 'United States', language: 'English', ageRating: 'G', quality: 'Full HD', popularity: 80, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'uXDfjJbdP4ijW5hWSBrPrlKpxab', backdrop: null, trailer: null, tags: ['feel-good', 'family'], description: 'A cowboy doll feels threatened when a flashy new space ranger becomes his owner\'s favorite toy.' },
    { id: 'la-la-land', title: 'La La Land', releaseDate: '2016-12-09', imdbRating: 8.0, duration: 128, genres: ['Romance', 'Comedy', 'Drama'], director: 'Damien Chazelle', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 82, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'uDO8zWDhfWwoFdKS4fzkUJt0Rf0', backdrop: null, trailer: null, tags: ['emotional', 'feel-good'], description: 'A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles.' },
    { id: 'amelie', title: 'Amélie', originalTitle: 'Le Fabuleux Destin d\'Amélie Poulain', releaseDate: '2001-04-25', imdbRating: 8.3, duration: 122, genres: ['Comedy', 'Romance'], director: 'Jean-Pierre Jeunet', country: 'France', language: 'French', ageRating: 'R', quality: 'Full HD', popularity: 74, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'nSxDa3M9aMvGVLoItzWTepQ5h5d', backdrop: null, trailer: null, tags: ['feel-good', 'hidden-gem'], description: 'A shy Parisian waitress secretly orchestrates small acts of kindness, until she must find the courage to pursue her own happiness.' },
    { id: 'past-lives', title: 'Past Lives', releaseDate: '2023-06-02', imdbRating: 7.8, duration: 106, genres: ['Romance', 'Drama'], director: 'Celine Song', country: 'United States', language: 'Korean', ageRating: 'PG-13', quality: '4K UHD', popularity: 72, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'k3waqVXSnvCZWfJYNtdamTgTtTA', backdrop: null, trailer: null, tags: ['emotional', 'hidden-gem'], description: 'Two childhood friends separated by emigration reunite in New York two decades later for one fateful week.' },
    { id: 'spirited-away', title: 'Spirited Away', originalTitle: '千と千尋の神隠し (Sen to Chihiro no Kamikakushi)', releaseDate: '2001-07-20', imdbRating: 8.6, duration: 125, genres: ['Animation', 'Fantasy', 'Adventure'], director: 'Hayao Miyazaki', country: 'Japan', language: 'Japanese', ageRating: 'PG', quality: 'Full HD', popularity: 85, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '39wmItIWsg5sZMyRUHLkWBcuVCM', backdrop: null, trailer: null, tags: ['family', 'mind-bending'], description: 'A young girl wanders into a world of spirits and must work in a magical bathhouse to free herself and her parents.' },
    { id: 'all-quiet-on-the-western-front', title: 'All Quiet on the Western Front', originalTitle: 'Im Westen nichts Neues', releaseDate: '2022-10-28', imdbRating: 7.8, duration: 148, genres: ['Drama', 'Action'], director: 'Edward Berger', country: 'Germany', language: 'German', ageRating: 'R', quality: '4K UHD', popularity: 74, isTrending: false, isAwardWinning: true, isFeatured: false, poster: '2IRjbi9cADuDMKmHdLK7LaqQDKA', backdrop: null, trailer: null, tags: ['history', 'epic'], description: 'A young German soldier\'s patriotic enthusiasm turns to despair in the trenches of the First World War.' },
    { id: 'life-is-beautiful', title: 'Life Is Beautiful', originalTitle: 'La vita è bella', releaseDate: '1997-12-20', imdbRating: 8.6, duration: 116, genres: ['Comedy', 'Drama', 'Romance'], director: 'Roberto Benigni', country: 'Italy', language: 'Italian', ageRating: 'PG-13', quality: 'Full HD', popularity: 76, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'mfnkSeeVOBVheuyn2lo4tfmOPQb', backdrop: null, trailer: null, tags: ['emotional', 'feel-good'], description: 'A Jewish-Italian bookshop owner uses humor and imagination to shield his young son from the horrors of a concentration camp.' },
    { id: 'it-2017', title: 'It', releaseDate: '2017-09-08', imdbRating: 7.3, duration: 135, genres: ['Horror', 'Fantasy'], director: 'Andy Muschietti', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 78, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '9E2y5Q7WlCVNEhP5GiVTjhEhx1o', backdrop: null, trailer: null, tags: ['dark'], description: 'A group of bullied kids in Derry, Maine band together to face a shape-shifting monster that feeds on fear.' },
    { id: 'get-out', title: 'Get Out', releaseDate: '2017-02-24', imdbRating: 7.8, duration: 104, genres: ['Horror', 'Mystery', 'Thriller'], director: 'Jordan Peele', country: 'United States', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 79, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'tFXcEccSQMf3lfhfXKSU9iRBpa3', backdrop: null, trailer: null, tags: ['twist', 'psychological', 'hidden-gem'], description: 'A young man\'s weekend visit to his girlfriend\'s family estate uncovers a disturbing secret.' },
    { id: 'the-conjuring', title: 'The Conjuring', releaseDate: '2013-07-19', imdbRating: 7.5, duration: 112, genres: ['Horror', 'Thriller'], director: 'James Wan', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 76, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'wVYREutTvI2tmxr6ujrHT704wGF', backdrop: null, trailer: null, tags: ['dark'], description: 'Paranormal investigators Ed and Lorraine Warren help a family terrorized by a dark presence in their farmhouse.' },
    { id: 'alien', title: 'Alien', releaseDate: '1979-05-25', imdbRating: 8.5, duration: 117, genres: ['Horror', 'Science Fiction'], director: 'Ridley Scott', country: 'United Kingdom', language: 'English', ageRating: 'R', quality: '4K UHD', popularity: 77, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'vfrQk5IPloGg1v9Rzbh2Eg3VGyM', backdrop: null, trailer: null, tags: ['dark'], description: 'The crew of the commercial spaceship Nostromo encounters a deadly lifeform after answering a mysterious distress call.' },
    { id: 'knives-out', title: 'Knives Out', releaseDate: '2019-11-27', imdbRating: 7.9, duration: 130, genres: ['Comedy', 'Crime', 'Mystery'], director: 'Rian Johnson', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 80, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'pThyQovXQrw2m0s9x82twj48Jq4', backdrop: null, trailer: null, tags: ['twist', 'feel-good'], description: 'A celebrated detective investigates the death of a wealthy crime novelist and his gloriously dysfunctional family.' },
    { id: 'the-grand-budapest-hotel', title: 'The Grand Budapest Hotel', releaseDate: '2014-03-28', imdbRating: 8.1, duration: 100, genres: ['Comedy', 'Drama', 'Adventure'], director: 'Wes Anderson', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 75, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'eWdyYQreja6JGCzqHWXpWHDrrPo', backdrop: null, trailer: null, tags: ['feel-good', 'hidden-gem'], description: 'A legendary concierge and his lobby boy are swept into a caper involving a priceless painting and a family fortune.' }
].map(createMovie);

/** Non-movie titles saved from index.html (TV series) – used only by the My List panel. */
const LIBRARY_EXTRAS = {
    'breaking-bad': { title: 'Breaking Bad', releaseYear: 2008, label: 'Series · 5 Seasons', imdbRating: 9.5, poster: 'ggFHVNu6YYI5L9pCfOacjizRGt', type: 'series' },
    'game-of-thrones': { title: 'Game of Thrones', releaseYear: 2011, label: 'Series · 8 Seasons', imdbRating: 9.2, poster: '1XS1oqL89opfnbLl8WnZY1O1uJx', type: 'series' },
    'the-last-of-us': { title: 'The Last of Us', releaseYear: 2023, label: 'Series · 2 Seasons', imdbRating: 8.7, poster: 'uKvVjHNqB5VmOrdxqAt2F7J78ED', type: 'series' },
    'stranger-things': { title: 'Stranger Things', releaseYear: 2016, label: 'Series · 5 Seasons', imdbRating: 8.7, poster: '49WJfeN0moxb9IPfGn8AIqMGskD', type: 'series' },
    'dark': { title: 'Dark', releaseYear: 2017, label: 'Series · 3 Seasons', imdbRating: 8.7, poster: 'apbrbWs8M9lyOpJYU5WXrpFbk1Z', type: 'series' },
    'peaky-blinders': { title: 'Peaky Blinders', releaseYear: 2013, label: 'Series · 6 Seasons', imdbRating: 8.8, poster: 'vUUqzWa2LnHIVqkaKVlVGkVcZIW', type: 'series' },
    'the-walking-dead': { title: 'The Walking Dead', releaseYear: 2010, label: 'Series · 11 Seasons', imdbRating: 8.1, poster: 'xf9wuDcqlUPWABZNeDKPbZUjWx0', type: 'series' },
    'shogun': { title: 'Shōgun', releaseYear: 2024, label: 'Series · 1 Season', imdbRating: 8.6, poster: '7O4iVfOMQmdCSxhOg1WnzG1AgYT', type: 'series' },
    'arcane': { title: 'Arcane', releaseYear: 2021, label: 'Series · 2 Seasons', imdbRating: 9.0, poster: 'fqldf2t8ztc9aiwn3k6mlX3tvRT', type: 'series' },
    'the-boys': { title: 'The Boys', releaseYear: 2019, label: 'Series · 4 Seasons', imdbRating: 8.7, poster: '2zmTngn1tYC1AvfnrFLhxeD82hz', type: 'series' },
    'wednesday': { title: 'Wednesday', releaseYear: 2022, label: 'Series · 2 Seasons', imdbRating: 8.1, poster: '9PFonBhy4cQy7Jz20NpMygczOkv', type: 'series' }
};

/* =========================================================
   02. STORAGE & MOVIE LOOKUP
   Catalog filtering, sorting and pagination are handled by MVC.
   This local movie lookup is retained only for existing preview / My List UI.
   ========================================================= */
const STORAGE_KEYS = {
    favorites: 'cineverse.favorites',
    watchlist: 'cineverse.watchlist'
};

const movieIndex = new Map(MOVIES.map((movie) => [movie.id, movie]));

/* =========================================================
   04. UTILITIES
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatDuration(minutes) {
    const h = Math.floor(minutes / 60), m = minutes % 60;
    return h ? `${h}h ${m}m` : `${m}m`;
}

function formatDate(iso) {
    return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function getDetailUrl(id) { return `movie-detail.html?id=${encodeURIComponent(id)}`; }
function getTrailerSearchUrl(movie) { return `https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.title} ${movie.releaseYear} official trailer`)}`; }

/* =========================================================
   05. STORAGE – same keys & shape as index.html (string id arrays)
   ========================================================= */
const Store = {
    read(key) {
        try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v : []; }
        catch (e) { return []; }
    },
    write(key, list) {
        try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
    },
    has(key, id) { return this.read(key).includes(id); },
    toggle(key, id) {
        const list = this.read(key);
        const idx = list.indexOf(id);
        if (idx > -1) list.splice(idx, 1); else list.unshift(id);
        this.write(key, list);
        return idx === -1;
    },
    getRaw(key, fallback) { try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; } },
    setRaw(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* ignore */ } }
};

/* =========================================================
   06. TOASTS (Bootstrap Toast, CineVerse styling)
   ========================================================= */
function showToast(message, { title = '', variant = 'accent', icon = 'bi-check2' } = {}) {
    const stack = $('#toastStack');
    const el = document.createElement('div');
    el.className = `toast cv-toast cv-toast--${variant}`;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-atomic', 'true');
    el.innerHTML = `
        <span class="cv-toast__icon"><i class="bi ${icon}"></i></span>
        <div class="cv-toast__msg">${title ? `<strong>${escapeHtml(title)}</strong>` : ''}<span>${escapeHtml(message)}</span></div>
        <button class="cv-toast__close" type="button" data-bs-dismiss="toast" aria-label="Dismiss"><i class="bi bi-x-lg"></i></button>`;
    stack.appendChild(el);
    document.body.classList.add('has-toast');
    el.addEventListener('hidden.bs.toast', () => {
        el.remove();
        if (!stack.children.length) document.body.classList.remove('has-toast');
    });
    bootstrap.Toast.getOrCreateInstance(el, { delay: 3600 }).show();
    while (stack.children.length > 3) stack.firstElementChild.remove();
}

/* =========================================================
   FILTER FORM UI HELPERS (visual/input assistance only)
   No client-side filtering, sorting, result rendering or URL mutation.
   ========================================================= */
function initFilterUiHelpers() {
    const form = $('#filterForm');
    if (!form) return;

    const minYear = $('#minYear', form);
    const maxYear = $('#maxYear', form);

    const yearPresets = {
        '2020-2025': [2020, 2025],
        '2010-2019': [2010, 2019],
        '2000-2009': [2000, 2009],
        'before-2000': ['', 1999]
    };

    $$('[data-year-preset]', form).forEach((button) => {
        button.addEventListener('click', () => {
            const preset = yearPresets[button.dataset.yearPreset];
            if (!preset || !minYear || !maxYear) return;

            const alreadySelected =
                minYear.value === String(preset[0]) &&
                maxYear.value === String(preset[1]);

            minYear.value = alreadySelected ? '' : String(preset[0]);
            maxYear.value = alreadySelected ? '' : String(preset[1]);

            $$('[data-year-preset]', form).forEach((item) => {
                item.classList.toggle('is-active', item === button && !alreadySelected);
                item.setAttribute('aria-pressed', String(item === button && !alreadySelected));
            });
        });
    });

    const ratingRange = $('#minRating', form);
    const ratingOutput = $('#minRatingOutput span');
    const ratingOutputContainer = $('#minRatingOutput');

    if (ratingRange) {
        const anyLabel = ratingOutputContainer?.dataset.anyLabel || 'Any';

        const updateRatingDisplay = () => {
            const value = Number(ratingRange.value || 0);
            if (ratingOutput) {
                ratingOutput.textContent = value > 0 ? `${value.toFixed(1)}+` : anyLabel;
            }

            const max = Number(ratingRange.max) || 9.5;
            ratingRange.style.setProperty('--fill', `${(value / max) * 100}%`);
            ratingRange.setAttribute(
                'aria-valuetext',
                value > 0 ? `${value.toFixed(1)} and above` : anyLabel
            );

            $$('[data-rating-preset]', form).forEach((button) => {
                const active = Number(button.dataset.ratingPreset) === value && value > 0;
                button.classList.toggle('is-active', active);
                button.setAttribute('aria-pressed', String(active));
            });
        };

        ratingRange.addEventListener('input', updateRatingDisplay);

        $$('[data-rating-preset]', form).forEach((button) => {
            button.addEventListener('click', () => {
                const presetValue = Number(button.dataset.ratingPreset);
                const currentValue = Number(ratingRange.value);
                ratingRange.value = currentValue === presetValue ? '0' : String(presetValue);
                updateRatingDisplay();
            });
        });

        updateRatingDisplay();
    }
}

/* =========================================================
   13. FAVORITES & WATCHLIST (shared with index.html)
   ========================================================= */
function getLibraryItem(id) {
    const movie = movieIndex.get(id);
    if (movie) return { title: movie.title, posterUrl: movie.posterUrl, meta: `${movie.releaseYear} · Movie · ${formatDuration(movie.duration)} · ★ ${movie.imdbRating}`, url: getDetailUrl(id) };
    const extra = LIBRARY_EXTRAS[id];
    if (extra) return { title: extra.title, posterUrl: `${TMDB_IMAGE_BASE}/w185/${extra.poster}.jpg`, meta: `${extra.releaseYear} · ${extra.label} · ★ ${extra.imdbRating}`, url: `${getDetailUrl(id)}&type=series` };
    return { title: id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), posterUrl: '', meta: 'Saved title', url: getDetailUrl(id) };
}

function syncLibraryButtons() {
    const favorites = Store.read(STORAGE_KEYS.favorites);
    const watchlist = Store.read(STORAGE_KEYS.watchlist);

    $$('.js-favorite').forEach((btn) => {
        const on = favorites.includes(btn.dataset.movieId);
        const title = getLibraryItem(btn.dataset.movieId).title;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.setAttribute('aria-label', on ? `Remove ${title} from favorites` : `Add ${title} to favorites`);
        const icon = btn.querySelector('i');
        if (icon) icon.className = `bi ${on ? 'bi-heart-fill' : 'bi-heart'}`;
    });

    $$('.js-watchlist').forEach((btn) => {
        const on = watchlist.includes(btn.dataset.movieId);
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
        const icon = btn.querySelector('i');
        if (icon) icon.className = `bi ${on ? 'bi-check-lg' : 'bi-plus-lg'}`;
        btn.title = on ? 'Remove from My List' : 'Add to My List';
    });

    const countEl = $('[data-watchlist-count]');
    if (countEl) countEl.textContent = watchlist.length ? watchlist.length : '';
}

function toggleFavorite(id, button) {
    const added = Store.toggle(STORAGE_KEYS.favorites, id);
    const { title } = getLibraryItem(id);
    syncLibraryButtons();
    renderMyList();
    if (button) { button.classList.remove('pop'); void button.offsetWidth; button.classList.add('pop'); }
    showToast(added ? `${title} added to favorites.` : `${title} removed from favorites.`, { variant: added ? 'accent' : 'info', icon: added ? 'bi-heart-fill' : 'bi-heart' });
}

function toggleWatchlist(id) {
    const added = Store.toggle(STORAGE_KEYS.watchlist, id);
    const { title } = getLibraryItem(id);
    syncLibraryButtons();
    renderMyList();
    showToast(added ? `${title} added to My List.` : `${title} removed from My List.`, { title: 'Your watchlist has been updated', variant: added ? 'success' : 'info', icon: added ? 'bi-bookmark-check-fill' : 'bi-bookmark-dash' });
}

function initLibraryActions() {
    document.addEventListener('click', (e) => {
        const fav = e.target.closest('.js-favorite');
        if (fav && fav.dataset.movieId) { e.preventDefault(); toggleFavorite(fav.dataset.movieId, fav); return; }
        const list = e.target.closest('.js-watchlist');
        if (list && list.dataset.movieId) { e.preventDefault(); toggleWatchlist(list.dataset.movieId); return; }
        const remove = e.target.closest('[data-remove-id]');
        if (remove) {
            Store.toggle(remove.dataset.removeFrom === 'favorites' ? STORAGE_KEYS.favorites : STORAGE_KEYS.watchlist, remove.dataset.removeId);
            syncLibraryButtons();
            renderMyList();
            showToast('Your watchlist has been updated.', { variant: 'info', icon: 'bi-bookmark-dash' });
        }
    });
    // Keep state in sync if index.html is open in another tab
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEYS.favorites || e.key === STORAGE_KEYS.watchlist) { syncLibraryButtons(); renderMyList(); }
    });
    syncLibraryButtons();
}

/* My List offcanvas (identical behavior to index.html) */
let activeListTab = 'watchlist';

function renderMyList() {
    const container = $('#myListItems');
    if (!container) return;
    const ids = Store.read(activeListTab === 'favorites' ? STORAGE_KEYS.favorites : STORAGE_KEYS.watchlist);
    if (!ids.length) {
        container.innerHTML = `
          <div class="list-empty">
            <i class="bi ${activeListTab === 'favorites' ? 'bi-heart' : 'bi-bookmark-plus'}"></i>
            <p class="mb-1 text-white fw-semibold">${activeListTab === 'favorites' ? 'No favorites yet' : 'Your list is empty'}</p>
            <small>Tap the ${activeListTab === 'favorites' ? 'heart' : '+'} icon on any title to save it here.</small>
          </div>`;
        return;
    }
    container.innerHTML = ids.map((id) => {
        const item = getLibraryItem(id);
        return `
          <div class="list-item">
            ${item.posterUrl ? `<img src="${item.posterUrl.replace('/w500/', '/w185/')}" alt="" loading="lazy">` : '<span class="list-item__ph"></span>'}
            <div class="list-item__info">
              <a href="${item.url}">${escapeHtml(item.title)}</a>
              <small>${escapeHtml(item.meta)}</small>
            </div>
            <button class="list-item__remove" type="button" data-remove-id="${escapeHtml(id)}" data-remove-from="${activeListTab}" aria-label="Remove ${escapeHtml(item.title)}"><i class="bi bi-x-circle"></i></button>
          </div>`;
    }).join('');
}

function initMyListPanel() {
    $$('[data-list-tab]').forEach((tab) => tab.addEventListener('click', () => {
        activeListTab = tab.dataset.listTab;
        $$('[data-list-tab]').forEach((t) => {
            const on = t === tab;
            t.classList.toggle('is-active', on);
            t.setAttribute('aria-selected', String(on));
        });
        renderMyList();
    }));
    renderMyList();
}

/* =========================================================
   14. MOVIE PREVIEW MODAL (trailer + graceful fallback)
   ========================================================= */
let previewModal = null;
let previewMovie = null;

function showMoviePreview(id, { autoplay = false } = {}) {
    const movie = movieIndex.get(id);
    if (!movie) return;
    previewMovie = movie;
    stopTrailer();

    const stage = $('#previewStage');
    stage.classList.toggle('is-poster', !movie.backdropUrl);
    $('#previewBackdrop').src = movie.backdropUrl || movie.posterUrl;
    $('#previewBackdrop').alt = '';
    $('#previewPoster').src = movie.posterUrl;
    $('#previewPoster').alt = `${movie.title} poster`;
    $('#previewTitle').textContent = movie.title;
    $('#previewBadge').innerHTML = movie.isTrending ? '<i class="bi bi-fire"></i>Trending' : movie.isAwardWinning ? '<i class="bi bi-award-fill"></i>Award Winner' : 'Movie';
    $('#previewQuality').textContent = movie.quality;
    $('#previewMeta').innerHTML = `
        <span class="imdb"><span class="imdb__logo">IMDb</span>${movie.imdbRating.toFixed(1)}</span>
        <span class="meta-dot">${movie.releaseYear}</span>
        <span class="meta-dot">${escapeHtml(movie.genres.slice(0, 2).join(' · '))}</span>
        <span class="meta-dot">${formatDuration(movie.duration)}</span>
        <span class="age-rating">${escapeHtml(movie.ageRating)}</span>`;
    $('#previewDesc').textContent = movie.description;
    $('#previewDirector').textContent = movie.director;
    $('#previewGenres').textContent = movie.genres.join(', ');
    $('#previewOrigin').textContent = `${movie.country} · ${movie.language}`;
    $('#previewReleased').textContent = formatDate(movie.releaseDate);
    $('#previewWatch').href = `${getDetailUrl(movie.id)}&play=true`;
    $('#previewDetails').href = getDetailUrl(movie.id);
    $('#previewList').dataset.movieId = movie.id;
    $('#previewFav').dataset.movieId = movie.id;
    $('#previewExternalTrailer').href = getTrailerSearchUrl(movie);
    $('#previewFallbackLink').href = getTrailerSearchUrl(movie);
    $('#previewPlay').setAttribute('aria-label', `Play ${movie.title} trailer`);
    syncLibraryButtons();

    previewModal.show();
    if (autoplay) setTimeout(playTrailer, 320);
}

function playTrailer() {
    if (!previewMovie) return;
    const stage = $('#previewStage');
    stage.classList.add('is-playing');
    if (previewMovie.trailerUrl) {
        const holder = $('#previewTrailer');
        const iframe = document.createElement('iframe');
        iframe.src = `${previewMovie.trailerUrl}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
        iframe.title = `${previewMovie.title} – official trailer`;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        holder.replaceChildren(iframe);
        holder.hidden = false;
    } else {
        $('#previewFallback').hidden = false;
    }
}

function stopTrailer() {
    const holder = $('#previewTrailer');
    holder.replaceChildren();          // removing the iframe stops playback
    holder.hidden = true;
    $('#previewFallback').hidden = true;
    $('#previewStage').classList.remove('is-playing');
}

function initPreviewModal() {
    previewModal = new bootstrap.Modal('#moviePreviewModal');
    $('#previewPlay').addEventListener('click', playTrailer);
    $('#moviePreviewModal').addEventListener('hidden.bs.modal', stopTrailer);
    document.addEventListener('click', (e) => {
        const play = e.target.closest('.js-play');
        if (play && play.dataset.movieId) { e.preventDefault(); showMoviePreview(play.dataset.movieId, { autoplay: true }); return; }
        const preview = e.target.closest('.js-preview');
        if (preview && preview.dataset.movieId) { e.preventDefault(); showMoviePreview(preview.dataset.movieId); }
    });
}

/* =========================================================
   16. NAVBAR, NAV SEARCH & SHARED PAGE BEHAVIOR (from index.html)
   ========================================================= */
function initNavbar() {
    const navbar = $('#site-navbar');
    const collapseEl = $('#primaryNav');
    const update = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    collapseEl.addEventListener('show.bs.collapse', () => navbar.classList.add('menu-open'));
    collapseEl.addEventListener('hidden.bs.collapse', () => navbar.classList.remove('menu-open'));
    $$('.cv-nav-links .nav-link').forEach((link) => link.addEventListener('click', () => {
        if (collapseEl.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
    }));

    }

function initNavSearch() {
    const form = document.getElementById('navSearch');
    const toggle = document.getElementById('searchToggle');
    const input = document.getElementById('searchInput');

    if (!form || !toggle || !input) return;

    const open = () => {
        form.classList.add('is-open');

        toggle.setAttribute('aria-expanded', 'true');
        input.tabIndex = 0;

        setTimeout(() => input.focus(), 120);
    };

    const close = () => {
        form.classList.remove('is-open');

        toggle.setAttribute('aria-expanded', 'false');
        input.tabIndex = -1;

        input.blur();
    };

    toggle.addEventListener('click', () => {
        if (form.classList.contains('is-open')) {
            if (input.value.trim()) {
                form.requestSubmit();
            } else {
                close();
            }
        } else {
            open();
        }
    });

    input.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            input.value = '';
            close();
            toggle.focus();
        }
    });

    document.addEventListener('click', event => {
        if (!form.contains(event.target)) {
            close();
        }
    });
}

function initBackToTop() {
    const btn = $('#backToTop');
    const update = () => btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
    window.addEventListener('scroll', update, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
    update();
}

function initSmoothScroll() {
    $$('a[href^="#"]').forEach((link) => link.addEventListener('click', (e) => {
        if (link.hasAttribute('data-bs-toggle')) return;
        const id = link.getAttribute('href');
        const target = id.length > 1 && document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }));
}

function initRevealOnScroll() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    }), { threshold: 0.08 });
    items.forEach((el) => io.observe(el));
}

function initHeroStats() {
    const stats = $$('[data-count-to]');
    if (prefersReducedMotion()) return;
    stats.forEach((el) => {
        const target = Number(el.dataset.countTo);
        const suffix = el.dataset.suffix || '';
        const start = performance.now();
        const step = (now) => {
            const p = Math.min(1, (now - start) / 1400);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased).toLocaleString('en-US')}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

function initImageFallbacks() {
    const handle = (img) => {
        const holder = img.closest('.poster-card__media, .movie-list-card__poster, .collection-card, .discovery-hero__media, .preview-stage');
        if (img.classList.contains('movie-list-card__backdrop')) { img.hidden = true; return; }
        if (!holder) { img.style.visibility = 'hidden'; return; }
        holder.classList.add('img-fallback');
    };
    document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG' && e.target.getAttribute('src')) handle(e.target); }, true);
}

function initFooter() {
    $('#copyrightYear').textContent = new Date().getFullYear();
    $('#languageSelect').addEventListener('change', (e) => {
        showToast(`Display language set to ${e.target.options[e.target.selectedIndex].text}.`, { title: 'Language updated', variant: 'info', icon: 'bi-globe2' });
    });
    $$('.app-badge').forEach((badge) => badge.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('The CineVerse app launches in 2027.', { title: 'Coming soon', variant: 'info', icon: 'bi-phone' });
    }));
}

/* =========================================================
   17. INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initImageFallbacks();
    initFilterUiHelpers();
    initNavbar();
    initNavSearch();
    initLibraryActions();
    initMyListPanel();
    initPreviewModal();
    initSmoothScroll();
    initBackToTop();
    initRevealOnScroll();
    initHeroStats();
    initFooter();
});