    'use strict';

    /* =========================================================
       01. CATALOG DATA (same MovieDto shape & IDs as movies.html)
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


    /** Extra titles used for recommendations on this page (same MovieDto shape). */
    const EXTRA_MOVIES = [
      { id: 'the-martian', title: 'The Martian', releaseDate: '2015-10-02', imdbRating: 8.0, duration: 144, genres: ['Science Fiction', 'Adventure', 'Drama'], director: 'Ridley Scott', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 84, isTrending: false, isAwardWinning: false, isFeatured: false, poster: '5BHuvQ6p9kfc091Z8RiFNhCwL4b', backdrop: null, trailer: null, tags: ['feel-good', 'emotional', 'blockbuster'], description: 'Stranded on Mars after his crew presumes him dead, an astronaut uses his ingenuity to survive and signal Earth.' },
      { id: 'gravity', title: 'Gravity', releaseDate: '2013-10-04', imdbRating: 7.7, duration: 91, genres: ['Science Fiction', 'Thriller', 'Drama'], director: 'Alfonso Cuarón', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 78, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'kZ2nZw8D681aphje8NJi8EfbL1U', backdrop: null, trailer: null, tags: ['emotional'], description: 'Two astronauts fight to survive after debris destroys their shuttle, leaving them adrift in orbit.' },
      { id: 'contact', title: 'Contact', releaseDate: '1997-07-11', imdbRating: 7.5, duration: 150, genres: ['Science Fiction', 'Drama', 'Mystery'], director: 'Robert Zemeckis', country: 'United States', language: 'English', ageRating: 'PG', quality: 'Full HD', popularity: 70, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'bCpMIywuNZeWt3i5UMLEIc0VSwM', backdrop: null, trailer: null, tags: ['mind-bending', 'emotional'], description: 'A radio astronomer detects a signal from deep space that contains plans for a mysterious machine.' },
      { id: '2001-a-space-odyssey', title: '2001: A Space Odyssey', releaseDate: '1968-04-02', imdbRating: 8.3, duration: 149, genres: ['Science Fiction', 'Mystery', 'Adventure'], director: 'Stanley Kubrick', country: 'United Kingdom', language: 'English', ageRating: 'G', quality: '4K UHD', popularity: 74, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 've72VxNqjGM69Uky4WTo2bK6rfq', backdrop: null, trailer: null, tags: ['mind-bending'], description: 'A mysterious black monolith guides humanity from the dawn of man to a voyage toward Jupiter.' },
      { id: 'ad-astra', title: 'Ad Astra', releaseDate: '2019-09-20', imdbRating: 6.5, duration: 123, genres: ['Science Fiction', 'Drama', 'Adventure'], director: 'James Gray', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 68, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'xBHvZcjRiWyobQ9kxBhO6B2dtRI', backdrop: null, trailer: null, tags: ['emotional'], description: 'An astronaut travels to the edge of the solar system to find his missing father and stop a threat to Earth.' },
      { id: 'dunkirk', title: 'Dunkirk', releaseDate: '2017-07-21', imdbRating: 7.8, duration: 106, genres: ['Action', 'Drama'], director: 'Christopher Nolan', country: 'United Kingdom', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 80, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'ebSnODDg9lbsMIaWg2uAbjn7TO5', backdrop: null, trailer: null, tags: ['epic', 'history'], description: 'Allied soldiers surrounded on the beaches of Dunkirk await rescue by land, sea and air during World War II.' },
      { id: 'tenet', title: 'Tenet', releaseDate: '2020-08-26', imdbRating: 7.3, duration: 150, genres: ['Action', 'Science Fiction', 'Thriller'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'PG-13', quality: '4K UHD', popularity: 82, isTrending: false, isAwardWinning: true, isFeatured: false, poster: 'k68nPLbIST6NP96JmTxmZijEvCA', backdrop: null, trailer: null, tags: ['mind-bending', 'blockbuster'], description: 'A secret agent learns to manipulate the flow of time to prevent an attack from the future.' },
      { id: 'memento', title: 'Memento', releaseDate: '2000-09-05', imdbRating: 8.4, duration: 113, genres: ['Mystery', 'Thriller'], director: 'Christopher Nolan', country: 'United States', language: 'English', ageRating: 'R', quality: 'Full HD', popularity: 76, isTrending: false, isAwardWinning: false, isFeatured: false, poster: 'yuNs09hvpHVU1cBTCAk9zxsL2oW', backdrop: null, trailer: null, tags: ['mind-bending', 'twist'], description: 'A man with short-term memory loss uses notes and tattoos to hunt for his wife\'s killer.' }
    ].map(createMovie);

    const ALL_MOVIES = [...MOVIES, ...EXTRA_MOVIES];
    const DEFAULT_MOVIE_ID = 'interstellar';

    /* =========================================================
       02. MOVIE DETAIL DATA (maps to MovieDetailDto / ViewModel)
       Rich data for showcase titles. Other titles fall back
       gracefully to catalog fields.
       ========================================================= */
    const profile = (path) => path ? `${TMDB_IMAGE_BASE}/w342/${path}.jpg` : null;
    const backdropImage = (path) => `${TMDB_IMAGE_BASE}/w1280/${path}.jpg`;
    const backdropOriginal = (path) => `${TMDB_IMAGE_BASE}/original/${path}.jpg`;

    const MOVIE_DETAILS = {
      interstellar: {
        tagline: 'Mankind was born on Earth. It was never meant to die here.',
        storyline: [
          'In the near future, blight and dust storms are slowly starving Earth. Crops fail one by one, and humanity has turned inward, forced to become a generation of caretakers. Former NASA test pilot Joseph Cooper now farms corn with his father-in-law and his two children, Tom and Murph.',
          'When a mysterious gravitational anomaly in Murph\'s bedroom leads them to the coordinates of a secret NASA facility, Cooper learns that a wormhole has appeared near Saturn, and that a handful of explorers have already passed through it in search of habitable worlds.',
          'Recruited to pilot the Endurance, Cooper must leave his family behind with no promise of return. Alongside biologist Amelia Brand and a small crew, he travels across galaxies where every hour near a black hole can cost years on Earth. The mission becomes a race against time, physics and the limits of human hope.'
        ],
        themes: [['bi-heart', 'Love across time'], ['bi-hourglass-split', 'Time & relativity'], ['bi-people', 'Parenthood'], ['bi-globe-americas', 'Survival of humanity'], ['bi-compass', 'Exploration'], ['bi-shield-heart', 'Sacrifice']],
        production: 'Developed from a treatment by theoretical physicist Kip Thorne and producer Lynda Obst, the project was rewritten by Jonathan and Christopher Nolan. It was shot largely on 35mm and IMAX 70mm film, with practical spacecraft models and projected imagery used in place of most green screen.',
        writers: ['Jonathan Nolan', 'Christopher Nolan'],
        producers: ['Emma Thomas', 'Christopher Nolan', 'Lynda Obst'],
        releaseDateLabel: 'November 7, 2014 (United States)',
        companies: ['Paramount Pictures', 'Warner Bros. Pictures', 'Legendary Pictures', 'Syncopy', 'Lynda Obst Productions'],
        countries: ['United States', 'United Kingdom'],
        budget: 'approx. $165 million',
        boxOffice: 'approx. $730 million+',
        audio: ['English 5.1 · Dolby Atmos', 'Turkish', 'Spanish', 'French'],
        cast: [
          { id: 'matthew-mcconaughey', name: 'Matthew McConaughey', character: 'Cooper', profile: 'lCySuYjhXix3FzQdS4oceDDrXKI' },
          { id: 'anne-hathaway', name: 'Anne Hathaway', character: 'Amelia Brand', profile: 's6tflSD20MGz04ZR2R1lZvhmC4Y' },
          { id: 'jessica-chastain', name: 'Jessica Chastain', character: 'Murph', profile: 'lodMzLKSdrPcBry6TdoDsMN3Vge' },
          { id: 'michael-caine', name: 'Michael Caine', character: 'Professor Brand', profile: 'bVZRMlpjTAO2pJK6v90buFgVbSW' },
          { id: 'mackenzie-foy', name: 'Mackenzie Foy', character: 'Young Murph', profile: '5NAoZq1aBA9ZwrGkkmjYaXmCN7S' },
          { id: 'casey-affleck', name: 'Casey Affleck', character: 'Tom', profile: 'k5UXdPwFvMs1n0Usxq7JeXUQbTG' },
          { id: 'matt-damon', name: 'Matt Damon', character: 'Dr. Mann', profile: 'At3JgvaNeEN4Z4ESKlhhes85Xo3' },
          { id: 'john-lithgow', name: 'John Lithgow', character: 'Donald', profile: 'fMbMRcG4oTPj7YAoG8RfuFE3YMZ' }
        ],
        extendedCast: [
          { id: 'wes-bentley', name: 'Wes Bentley', character: 'Doyle' },
          { id: 'david-gyasi', name: 'David Gyasi', character: 'Romilly' },
          { id: 'ellen-burstyn', name: 'Ellen Burstyn', character: 'Old Murph' },
          { id: 'timothee-chalamet', name: 'Timothée Chalamet', character: 'Young Tom' },
          { id: 'topher-grace', name: 'Topher Grace', character: 'Getty' },
          { id: 'bill-irwin', name: 'Bill Irwin', character: 'TARS (voice)' }
        ],
        crew: [
          { role: 'Director', name: 'Christopher Nolan', profile: 'xuAIuYSmsUzKlUMBFGVZaWsY3DZ', featured: true },
          { role: 'Original Music', name: 'Hans Zimmer', profile: 'tpQnDeHY15szIXvpnhlprufz4d', featured: true },
          { role: 'Screenplay', name: 'Jonathan Nolan & Christopher Nolan' },
          { role: 'Cinematography', name: 'Hoyte van Hoytema' },
          { role: 'Editor', name: 'Lee Smith' },
          { role: 'Producer', name: 'Emma Thomas' }
        ],
        awards: {
          hero: { label: 'Academy Award Winner', title: 'Best Visual Effects', detail: '87th Academy Awards (2015) · Paul Franklin, Andrew Lockley, Ian Hunter and Scott Fisher' },
          counts: [{ value: 1, label: 'Oscar win' }, { value: 5, label: 'Oscar nominations' }, { value: 1, label: 'BAFTA win' }],
          items: [
            { status: 'Won', title: 'BAFTA Award – Best Special Visual Effects (2015)' },
            { status: 'Nominated', title: 'Academy Award – Best Original Score (Hans Zimmer)', nominee: true },
            { status: 'Nominated', title: 'Academy Awards – Best Sound Editing & Best Sound Mixing', nominee: true },
            { status: 'Nominated', title: 'Academy Award – Best Production Design', nominee: true },
            { status: 'Science', title: 'Its black-hole imagery, developed with Kip Thorne and DNEG, was described in peer-reviewed papers on gravitational lensing (2015).', note: true }
          ]
        },
        media: [
          { id: 'int-trailer', type: 'Official Trailer', title: 'Interstellar – Official Trailer', youtubeId: 'zSWdZVtXT7E' },
          { id: 'int-teaser', type: 'Official Teaser', title: 'Interstellar – Teaser Trailer', youtubeId: '0vxOhd4qlnA' },
          { id: 'int-trailer-2', type: 'Trailer', title: 'Interstellar – Official Trailer 2', youtubeId: '2LqzF5WauAw' },
          { id: 'int-bts', type: 'Behind the Scenes', title: 'The Science of Interstellar', search: 'Interstellar behind the scenes making of official', thumb: 'pbrkL804c8yAv3zBZR4QPEafpAR' },
          { id: 'int-featurette', type: 'Featurette', title: 'Building the Endurance & TARS', search: 'Interstellar featurette official', thumb: 'rAiYTfKGqDCRIIqo664sY9XZIvQ' },
          { id: 'int-score', type: 'Soundtrack', title: 'Hans Zimmer on the Interstellar Score', search: 'Hans Zimmer Interstellar soundtrack official', thumb: 'xJHokMbljvjADYdit5fK5VQsXEG' }
        ],
        gallery: ['xJHokMbljvjADYdit5fK5VQsXEG', 'rAiYTfKGqDCRIIqo664sY9XZIvQ', 'pbrkL804c8yAv3zBZR4QPEafpAR', 'ln2Gre4IYRhpjuGVybbtaF4CLo5', '8sNiAp4WRBAVWmyduLrXwF5sWQ1', 'eYxnlTLnSCzk8bLyS6KfOnL4ZIW'],
        ai: {
          shouldWatch: [
            'Interstellar is for anyone who loves big ideas wrapped around a very human story. At its heart, it\'s about a father and a daughter, and about the promises we make to the people we love.',
            'Watch it if you enjoy awe-inspiring space visuals, scientifically grounded science fiction and a soundtrack that you will feel in your chest. It rewards patience: the first act is deliberately grounded on Earth before the film opens up into something vast.',
            'It may not be for you if you prefer fast-paced action or dislike long runtimes; at nearly three hours, it\'s best experienced on the biggest screen you have, with the sound turned up.'
          ],
          easterEggs: [
            'Physicist Kip Thorne, who later shared the 2017 Nobel Prize in Physics, served as scientific consultant and executive producer.',
            'The black hole Gargantua was rendered with new software built by DNEG from Thorne\'s equations, and the work led to published scientific papers.',
            'Hans Zimmer began writing music from a one-page letter by Nolan about a parent and child, before he knew the film was set in space.',
            'The score\'s signature organ was recorded at the Temple Church in London.',
            'The robots TARS and CASE were largely practical puppets, operated and voiced on set by Bill Irwin.',
            'Instead of green screens, many cockpit scenes used large projections outside the windows so the actors could react to real imagery.'
          ],
          explain: [
            'Inside the black hole, Cooper ends up in a tesseract: a five-dimensional space built by future humans ("they") that lets him see moments of Murph\'s bedroom across time.',
            'He realises that he was the "ghost" all along. Using gravity, which can travel across dimensions, he pushes books and later encodes quantum data into the second hand of the watch he gave Murph.',
            'Adult Murph decodes the data, solves the gravity equation and enables humanity\'s mass exodus from Earth. The bootstrap paradox, in which humanity saves itself, is the film\'s central idea: love and connection act as a guide across time.',
            'Cooper wakes up on Cooper Station decades later, reunites with an elderly Murph, and then leaves to join Amelia Brand, who has started a new colony on Edmunds\' planet.'
          ],
          family: 'Rated PG-13 for some intense perilous action and brief strong language. There is no sexual content and little violence, but long runtime, intense peril and emotional themes make it best for ages 12 and up.',
          masterpiece: 'Critics and audiences often point to its rare combination of scientific ambition (working closely with physicist Kip Thorne), groundbreaking practical and visual effects that won an Academy Award, Hans Zimmer\'s organ-driven score, and an emotional core about a father and daughter separated by time. It\'s a blockbuster that asks big questions without losing its heart.'
        }
      },
      inception: {
        tagline: 'Your mind is the scene of the crime.',
        writers: ['Christopher Nolan'], producers: ['Emma Thomas', 'Christopher Nolan'],
        companies: ['Warner Bros. Pictures', 'Legendary Pictures', 'Syncopy'],
        cast: [
          { id: 'leonardo-dicaprio', name: 'Leonardo DiCaprio', character: 'Cobb' }, { id: 'joseph-gordon-levitt', name: 'Joseph Gordon-Levitt', character: 'Arthur' },
          { id: 'elliot-page', name: 'Elliot Page', character: 'Ariadne' }, { id: 'tom-hardy', name: 'Tom Hardy', character: 'Eames' },
          { id: 'ken-watanabe', name: 'Ken Watanabe', character: 'Saito' }, { id: 'cillian-murphy', name: 'Cillian Murphy', character: 'Robert Fischer' },
          { id: 'marion-cotillard', name: 'Marion Cotillard', character: 'Mal' }, { id: 'michael-caine', name: 'Michael Caine', character: 'Professor Miles' }
        ],
        crew: [{ role: 'Director', name: 'Christopher Nolan', profile: 'xuAIuYSmsUzKlUMBFGVZaWsY3DZ', featured: true }, { role: 'Original Music', name: 'Hans Zimmer', profile: 'tpQnDeHY15szIXvpnhlprufz4d', featured: true }, { role: 'Cinematography', name: 'Wally Pfister' }, { role: 'Editor', name: 'Lee Smith' }],
        awards: { hero: { label: 'Academy Award Winner', title: '4 Academy Awards', detail: 'Cinematography, Sound Editing, Sound Mixing and Visual Effects (2011)' }, counts: [{ value: 4, label: 'Oscar wins' }, { value: 8, label: 'Oscar nominations' }], items: [{ status: 'Nominated', title: 'Academy Award – Best Picture', nominee: true }, { status: 'Nominated', title: 'Academy Award – Best Original Screenplay', nominee: true }] }
      },
      'the-dark-knight': {
        tagline: 'Why so serious?',
        writers: ['Jonathan Nolan', 'Christopher Nolan'], producers: ['Emma Thomas', 'Charles Roven', 'Christopher Nolan'],
        companies: ['Warner Bros. Pictures', 'Legendary Pictures', 'Syncopy', 'DC Comics'],
        cast: [
          { id: 'christian-bale', name: 'Christian Bale', character: 'Bruce Wayne / Batman' }, { id: 'heath-ledger', name: 'Heath Ledger', character: 'Joker' },
          { id: 'aaron-eckhart', name: 'Aaron Eckhart', character: 'Harvey Dent' }, { id: 'michael-caine', name: 'Michael Caine', character: 'Alfred' },
          { id: 'maggie-gyllenhaal', name: 'Maggie Gyllenhaal', character: 'Rachel Dawes' }, { id: 'gary-oldman', name: 'Gary Oldman', character: 'James Gordon' },
          { id: 'morgan-freeman', name: 'Morgan Freeman', character: 'Lucius Fox' }
        ],
        crew: [{ role: 'Director', name: 'Christopher Nolan', profile: 'xuAIuYSmsUzKlUMBFGVZaWsY3DZ', featured: true }, { role: 'Original Music', name: 'Hans Zimmer & James Newton Howard', featured: true }, { role: 'Cinematography', name: 'Wally Pfister' }, { role: 'Editor', name: 'Lee Smith' }],
        awards: { hero: { label: 'Academy Award Winner', title: 'Best Supporting Actor – Heath Ledger', detail: '81st Academy Awards (2009) · The film also won Best Sound Editing' }, counts: [{ value: 2, label: 'Oscar wins' }, { value: 8, label: 'Oscar nominations' }], items: [{ status: 'Won', title: 'Academy Award – Best Sound Editing' }] }
      },
      oppenheimer: {
        tagline: 'The world forever changes.',
        writers: ['Christopher Nolan'], producers: ['Emma Thomas', 'Charles Roven', 'Christopher Nolan'],
        companies: ['Universal Pictures', 'Syncopy', 'Atlas Entertainment'],
        countries: ['United States', 'United Kingdom'],
        cast: [
          { id: 'cillian-murphy', name: 'Cillian Murphy', character: 'J. Robert Oppenheimer' }, { id: 'emily-blunt', name: 'Emily Blunt', character: 'Kitty Oppenheimer' },
          { id: 'matt-damon', name: 'Matt Damon', character: 'Leslie Groves' }, { id: 'robert-downey-jr', name: 'Robert Downey Jr.', character: 'Lewis Strauss' },
          { id: 'florence-pugh', name: 'Florence Pugh', character: 'Jean Tatlock' }, { id: 'josh-hartnett', name: 'Josh Hartnett', character: 'Ernest Lawrence' },
          { id: 'kenneth-branagh', name: 'Kenneth Branagh', character: 'Niels Bohr' }
        ],
        crew: [{ role: 'Director', name: 'Christopher Nolan', profile: 'xuAIuYSmsUzKlUMBFGVZaWsY3DZ', featured: true }, { role: 'Original Music', name: 'Ludwig Göransson', featured: true }, { role: 'Cinematography', name: 'Hoyte van Hoytema' }, { role: 'Editor', name: 'Jennifer Lame' }],
        awards: { hero: { label: 'Academy Award Winner', title: 'Best Picture', detail: '96th Academy Awards (2024) · 7 wins including Best Director and Best Actor' }, counts: [{ value: 7, label: 'Oscar wins' }, { value: 13, label: 'Oscar nominations' }], items: [{ status: 'Won', title: 'Best Director – Christopher Nolan' }, { status: 'Won', title: 'Best Actor – Cillian Murphy' }, { status: 'Won', title: 'Best Supporting Actor – Robert Downey Jr.' }, { status: 'Won', title: 'Cinematography, Film Editing & Original Score' }] }
      },
      'dune-part-two': {
        tagline: 'Long live the fighters.',
        writers: ['Denis Villeneuve', 'Jon Spaihts'], producers: ['Mary Parent', 'Cale Boyter', 'Tanya Lapointe', 'Denis Villeneuve'],
        companies: ['Legendary Pictures', 'Warner Bros. Pictures'],
        cast: [
          { id: 'timothee-chalamet', name: 'Timothée Chalamet', character: 'Paul Atreides' }, { id: 'zendaya', name: 'Zendaya', character: 'Chani' },
          { id: 'rebecca-ferguson', name: 'Rebecca Ferguson', character: 'Lady Jessica' }, { id: 'josh-brolin', name: 'Josh Brolin', character: 'Gurney Halleck' },
          { id: 'austin-butler', name: 'Austin Butler', character: 'Feyd-Rautha' }, { id: 'florence-pugh', name: 'Florence Pugh', character: 'Princess Irulan' },
          { id: 'javier-bardem', name: 'Javier Bardem', character: 'Stilgar' }, { id: 'stellan-skarsgard', name: 'Stellan Skarsgård', character: 'Baron Harkonnen' }
        ],
        crew: [{ role: 'Director', name: 'Denis Villeneuve', featured: true }, { role: 'Original Music', name: 'Hans Zimmer', profile: 'tpQnDeHY15szIXvpnhlprufz4d', featured: true }, { role: 'Cinematography', name: 'Greig Fraser' }, { role: 'Editor', name: 'Joe Walker' }],
        awards: { hero: { label: 'Academy Award Winner', title: 'Best Sound & Best Visual Effects', detail: '97th Academy Awards (2025)' }, counts: [{ value: 2, label: 'Oscar wins' }, { value: 5, label: 'Oscar nominations' }], items: [{ status: 'Nominated', title: 'Academy Award – Best Picture', nominee: true }] }
      },
      'the-matrix': {
        tagline: 'Welcome to the Real World.',
        writers: ['Lana Wachowski', 'Lilly Wachowski'], producers: ['Joel Silver'],
        companies: ['Warner Bros.', 'Village Roadshow Pictures', 'Silver Pictures'],
        cast: [
          { id: 'keanu-reeves', name: 'Keanu Reeves', character: 'Neo' }, { id: 'laurence-fishburne', name: 'Laurence Fishburne', character: 'Morpheus' },
          { id: 'carrie-anne-moss', name: 'Carrie-Anne Moss', character: 'Trinity' }, { id: 'hugo-weaving', name: 'Hugo Weaving', character: 'Agent Smith' },
          { id: 'joe-pantoliano', name: 'Joe Pantoliano', character: 'Cypher' }
        ],
        crew: [{ role: 'Directors', name: 'Lana & Lilly Wachowski', featured: true }, { role: 'Original Music', name: 'Don Davis', featured: true }, { role: 'Cinematography', name: 'Bill Pope' }, { role: 'Editor', name: 'Zach Staenberg' }],
        awards: { hero: { label: 'Academy Award Winner', title: '4 Academy Awards', detail: 'Film Editing, Sound, Sound Effects Editing and Visual Effects (2000)' }, counts: [{ value: 4, label: 'Oscar wins' }, { value: 4, label: 'Oscar nominations' }], items: [] }
      },
      parasite: {
        tagline: 'Act like you own the place.',
        writers: ['Bong Joon Ho', 'Han Jin-won'], producers: ['Kwak Sin-ae', 'Bong Joon Ho'],
        companies: ['Barunson E&A'],
        cast: [
          { id: 'song-kang-ho', name: 'Song Kang-ho', character: 'Kim Ki-taek' }, { id: 'lee-sun-kyun', name: 'Lee Sun-kyun', character: 'Park Dong-ik' },
          { id: 'cho-yeo-jeong', name: 'Cho Yeo-jeong', character: 'Park Yeon-kyo' }, { id: 'choi-woo-shik', name: 'Choi Woo-shik', character: 'Kim Ki-woo' },
          { id: 'park-so-dam', name: 'Park So-dam', character: 'Kim Ki-jung' }
        ],
        crew: [{ role: 'Director', name: 'Bong Joon Ho', featured: true }, { role: 'Original Music', name: 'Jung Jae-il', featured: true }, { role: 'Cinematography', name: 'Hong Kyung-pyo' }, { role: 'Editor', name: 'Yang Jin-mo' }],
        awards: { hero: { label: 'Academy Award Winner', title: 'Best Picture', detail: '92nd Academy Awards (2020) · First non-English-language Best Picture winner' }, counts: [{ value: 4, label: 'Oscar wins' }, { value: 6, label: 'Oscar nominations' }], items: [{ status: 'Won', title: 'Best Director, Original Screenplay & International Feature Film' }, { status: 'Won', title: 'Palme d\'Or – Cannes Film Festival (2019)' }] }
      }
    };

    /* =========================================================
       03. VIDEO SOURCE CONFIGURATION (kept separate from player logic)
       A backend would return one PlayerConfigDto per movie.
       ========================================================= */
    const DEMO_VIDEO = {
      title: 'Big Buck Bunny',
      credit: 'Big Buck Bunny © Blender Foundation · peach.blender.org · CC BY 3.0',
      // Tried in order; the player fails over to the next source on network errors.
      sources: [
        { src: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', type: 'video/mp4' },
        { src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', type: 'video/mp4' },
        { src: 'https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_320x180.mp4', type: 'video/mp4' }
      ]
    };

    const DEMO_SUBTITLES = {
      en: ['[Demo subtitles] Welcome to CineVerse demo playback.', 'This video is Big Buck Bunny by the Blender Foundation.', 'Subtitles are rendered with the native HTML5 TextTrack API.', 'Switch languages anytime from the CC button or Settings.', 'Your progress is saved automatically while you watch.', 'Press K or Space to pause, and F for fullscreen.'],
      tr: ['[Demo altyazı] CineVerse demo oynatımına hoş geldiniz.', 'Bu video, Blender Foundation\'ın Big Buck Bunny filmidir.', 'Altyazılar yerel HTML5 TextTrack API ile gösterilir.', 'Dili istediğiniz zaman CC düğmesinden veya Ayarlar\'dan değiştirin.', 'İzleme ilerlemeniz otomatik olarak kaydedilir.', 'Duraklatmak için K veya Boşluk, tam ekran için F tuşuna basın.']
    };

    /** Builds the player configuration for a movie (PlayerConfigDto shape). */
    function getPlayerConfig(movie) {
      return {
        movieId: movie.id,
        videoUrl: DEMO_VIDEO.sources[0].src,
        videoSources: DEMO_VIDEO.sources,
        posterUrl: movie.backdropUrl ? movie.backdropUrl.replace('/w1280/', '/original/') : movie.posterUrl,
        trailerUrl: movie.trailerUrl,
        duration: null,                 // filled from HTMLMediaElement.duration at runtime
        isDemo: true,
        demoTitle: DEMO_VIDEO.title,
        demoCredit: DEMO_VIDEO.credit,
        subtitleTracks: [
          { id: 'en', label: 'English', srclang: 'en', isDemo: true, cues: DEMO_SUBTITLES.en },
          { id: 'tr', label: 'Turkish', srclang: 'tr', isDemo: true, cues: DEMO_SUBTITLES.tr }
        ],
        // One real source today. A backend can add { id, label, height, src } entries per rendition.
        availableQualities: [{ id: 'source', label: 'Demo source', height: null, src: null }]
      };
    }

    /* =========================================================
       04. STORAGE (same keys as index.html / movies.html)
       ========================================================= */
    const STORAGE_KEYS = {
      favorites: 'cineverse.favorites',
      watchlist: 'cineverse.watchlist',
      watchHistory: 'cineverse.watchHistory',
      playerPrefs: 'cineverse.playerPrefs',
      userRatings: 'cineverse.userRatings',
      userReviews: 'cineverse.userReviews',
      reviewVotes: 'cineverse.reviewVotes'
    };

    const Store = {
      read(key) {
        try { const v = JSON.parse(localStorage.getItem(key)); return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []; }
        catch (e) { return []; }
      },
      write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
      },
      readObject(key) {
        try { const v = JSON.parse(localStorage.getItem(key)); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
        catch (e) { return {}; }
      },
      toggle(key, id) {
        const list = this.read(key);
        const idx = list.indexOf(id);
        if (idx > -1) list.splice(idx, 1); else list.unshift(id);
        this.write(key, list);
        return idx === -1;
      }
    };

    /* =========================================================
       05. UTILITIES
       ========================================================= */
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
    const escapeHtml = (str) => String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const toSlug = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
    const initialsOf = (name) => name.split(/[\s&]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const hueOf = (text) => [...String(text)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

    function formatRuntime(minutes) {
      const h = Math.floor(minutes / 60), m = minutes % 60;
      return h ? `${h}h ${m}m` : `${m}m`;
    }
    function formatClock(seconds) {
      if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
      const s = Math.floor(seconds % 60), m = Math.floor(seconds / 60) % 60, h = Math.floor(seconds / 3600);
      return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
    }
    function formatRemaining(seconds) {
      const m = Math.floor(seconds / 60), s = Math.round(seconds % 60);
      return m ? `${m}m ${s}s` : `${s}s`;
    }
    function formatDate(iso) {
      return new Date(`${iso.slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    const getDetailUrl = (id) => `movie-detail.html?id=${encodeURIComponent(id)}`;
    const youtubeSearchUrl = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

    function getMovieById(id) {
      return ALL_MOVIES.find((m) => m.id === id) || null;
    }
    function getMovieDetails(movie) {
      return MOVIE_DETAILS[movie.id] || {};
    }

    /* Rendering helper: data-bind templates (same convention as movies.html) */
    function bindTemplate(root, model) {
      const nodes = root.matches('[data-bind]') ? [root, ...$$('[data-bind]', root)] : $$('[data-bind]', root);
      nodes.forEach((node) => {
        node.getAttribute('data-bind').split(';').forEach((pair) => {
          const [attr, field] = pair.split(':').map((s) => s.trim());
          const value = model[field];
          switch (attr) {
            case 'text': node.textContent = value ?? ''; break;
            case 'hidden': node.hidden = Boolean(value); break;
            case 'movieId': node.dataset.movieId = value; break;
            case 'castId': node.dataset.castId = value; break;
            case 'reviewId': node.dataset.reviewId = value; break;
            case 'genre': node.dataset.genre = toSlug(value); break;
            case 'fallbackTitle': node.dataset.fallbackTitle = value; break;
            case 'hue': node.style.setProperty('--hue', value); break;
            case 'spoiler': node.classList.toggle('is-spoiler', Boolean(value)); break;
            default: if (value != null && value !== '') node.setAttribute(attr, value);
          }
        });
        node.removeAttribute('data-bind');
      });
      return root;
    }
    const cloneTemplate = (id) => document.getElementById(id).content.firstElementChild.cloneNode(true);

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
      el.addEventListener('hidden.bs.toast', () => el.remove());
      bootstrap.Toast.getOrCreateInstance(el, { delay: 3600 }).show();
      while (stack.children.length > 3) stack.firstElementChild.remove();
    }

    /* =========================================================
       07. PAGE STATE
       ========================================================= */
    const detailState = { movie: null, details: {}, reviewSort: 'helpful', reviewLimit: 4, pendingRating: 0, revealedSpoilers: new Set() };

    /* =========================================================
       08. MOVIE DETAIL RENDERING
       ========================================================= */
    function setField(root, field, value) {
      $$(`[data-field="${field}"]`, root).forEach((el) => (el.textContent = value));
    }

    function renderMovieHero(movie, details) {
      document.title = `${movie.title} (${movie.releaseYear}) – Watch on CineVerse`;
      const hero = $('#detail-hero');
      const bg = $('#heroBackdrop');
      bg.src = movie.backdropUrl ? movie.backdropUrl.replace('/w1280/', '/original/') : movie.posterUrl.replace('/w500/', '/original/');
      bg.alt = '';
      hero.classList.toggle('detail-hero--poster-bg', !movie.backdropUrl);
      $('#heroPoster').src = movie.posterUrl;
      $('#heroPoster').alt = `${movie.title} (${movie.releaseYear}) movie poster`;
      $('#heroPosterFigure').dataset.fallbackTitle = movie.title;
      $('#heroPosterQuality').textContent = movie.quality === '4K UHD' ? '4K' : movie.quality;

      const primaryGenre = movie.genres[0];
      $('#breadcrumbGenre').textContent = primaryGenre;
      $('#breadcrumbGenre').href = `movies.html?genres=${encodeURIComponent(primaryGenre)}`;
      $('#breadcrumbTitle').textContent = movie.title;

      const status = $('#heroStatusBadge');
      status.innerHTML = movie.isFeatured ? '<i class="bi bi-stars"></i>Featured Movie' : movie.isTrending ? '<i class="bi bi-fire"></i>Trending Now' : '<i class="bi bi-play-circle"></i>Now Streaming';

      setField(hero, 'imdbRating', movie.imdbRating.toFixed(1));
      $('#movieTitle').textContent = movie.title;
      const original = $('#movieOriginalTitle');
      original.hidden = movie.originalTitle === movie.title;
      original.textContent = `Original title: ${movie.originalTitle}`;
      const tagline = $('#movieTagline');
      tagline.hidden = !details.tagline;
      tagline.textContent = details.tagline || '';

      setField(hero, 'releaseYear', movie.releaseYear);
      setField(hero, 'duration', formatRuntime(movie.duration));
      setField(hero, 'ageRating', movie.ageRating);
      setField(hero, 'quality', movie.quality);
      setField(hero, 'audio', (details.audio || [`${movie.language} 5.1`, 'Turkish', 'Spanish']).join(' · '));

      renderGenreBadges($('#heroGenres'), movie.genres);
      $('#heroDescription').textContent = movie.description;

      $$('.js-watchlist, .js-favorite').forEach((b) => { if (b.id) b.dataset.movieId = movie.id; });
    }

    function renderGenreBadges(container, genres) {
      container.replaceChildren(...genres.map((g) => {
        const a = document.createElement('a');
        a.className = 'genre-badge';
        a.href = `movies.html?genres=${encodeURIComponent(g)}`;
        a.textContent = g;
        return a;
      }));
    }

    function renderMovieStatistics(movie, details) {
      $('#statImdb').textContent = movie.imdbRating.toFixed(1);
      $('#statYear').textContent = movie.releaseYear;
      $('#statRuntime').textContent = `${formatRuntime(movie.duration)}`;
      $('#statDirector').textContent = movie.director;
      $('#statDirector').title = movie.director;
      $('#statCountry').textContent = (details.countries || [movie.country]).join(', ');
      $('#statCountry').title = $('#statCountry').textContent;
      $('#statLanguage').textContent = movie.language;
    }

    function renderMovieOverview(movie, details) {
      const story = $('#storyline');
      const paragraphs = details.storyline || [movie.description];
      $('#storylineText').replaceChildren(...paragraphs.map((t) => { const p = document.createElement('p'); p.textContent = t; return p; }));
      story.classList.toggle('is-short', paragraphs.join(' ').length < 420);
      story.classList.remove('is-expanded');

      const themes = details.themes || movie.tags.filter((t) => t !== 'blockbuster').map((t) => ['bi-tag', t.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())]);
      $('#themesBlock').hidden = !themes.length;
      $('#movieThemes').replaceChildren(...themes.map(([icon, label]) => {
        const span = document.createElement('span');
        span.className = 'theme-chip';
        span.innerHTML = `<i class="bi ${icon}"></i>${escapeHtml(label)}`;
        return span;
      }));
      renderGenreBadges($('#overviewGenres'), movie.genres);
      $('#productionBlock').hidden = !details.production;
      $('#productionNote').textContent = details.production || '';

      const facts = {
        director: movie.director,
        writers: details.writers?.join(', '),
        producers: details.producers?.join(', '),
        releaseDate: details.releaseDateLabel || formatDate(movie.releaseDate),
        companies: details.companies?.join(', '),
        countries: (details.countries || [movie.country]).join(', '),
        language: movie.language,
        runtime: `${movie.duration} minutes (${formatRuntime(movie.duration)})`,
        budget: details.budget ? `${details.budget}<small>Approximate figure, for demonstration</small>` : null,
        boxOffice: details.boxOffice ? `${details.boxOffice}<small>Approximate figure, for demonstration</small>` : null
      };
      Object.entries(facts).forEach(([key, value]) => {
        const row = $(`[data-fact="${key}"]`);
        row.hidden = !value;
        if (value) $('dd', row).innerHTML = key === 'budget' || key === 'boxOffice' ? value : escapeHtml(value);
      });
    }

    function toCastModel(person) {
      const profileUrl = profile(person.profile);
      return { ...person, profileUrl, noProfile: !profileUrl, profileAlt: `${person.name} portrait`, initials: initialsOf(person.name), hue: hueOf(person.name) };
    }

    function renderMovieCast(movie, details) {
      const cast = details.cast || [];
      const track = $('#castTrack');
      $('#castRow').hidden = !cast.length;
      $('#castEmpty').hidden = cast.length > 0;
      $('#fullCastBtn').hidden = !cast.length;
      $$('[data-row-prev="castTrack"], [data-row-next="castTrack"]').forEach((b) => (b.closest('.row-nav').hidden = !cast.length));
      track.replaceChildren(...cast.map((p) => bindTemplate(cloneTemplate('castCardTemplate'), toCastModel(p))));
      const full = [...cast, ...(details.extendedCast || [])];
      $('#fullCastTitle').textContent = `Full Cast · ${movie.title}`;
      $('#fullCastGrid').replaceChildren(...full.map((p) => bindTemplate(cloneTemplate('castCardTemplate'), toCastModel(p))));
    }

    function createCrewCard(person) {
      const card = document.createElement('article');
      card.className = `crew-card${person.featured ? ' crew-card--featured' : ''}`;
      const avatar = document.createElement('span');
      avatar.className = 'crew-card__avatar';
      avatar.style.setProperty('--hue', hueOf(person.name));
      avatar.textContent = initialsOf(person.name);
      if (person.profile) {
        const img = document.createElement('img');
        img.src = profile(person.profile);
        img.alt = `${person.name} portrait`;
        img.loading = 'lazy';
        avatar.appendChild(img);
      }
      const info = document.createElement('div');
      info.innerHTML = `<p class="crew-card__role">${escapeHtml(person.role)}</p><h3 class="crew-card__name">${escapeHtml(person.name)}</h3>`;
      card.append(avatar, info);
      return card;
    }

    function renderMovieCrew(movie, details) {
      const crew = details.crew || [{ role: 'Director', name: movie.director, featured: true }];
      $('#crewFeatured').replaceChildren(...crew.filter((c) => c.featured).map(createCrewCard));
      $('#crewGrid').replaceChildren(...crew.filter((c) => !c.featured).map(createCrewCard));
      $('#crewGrid').hidden = !crew.some((c) => !c.featured);
    }

    function renderMovieAwards(movie, details) {
      const awards = details.awards;
      const section = $('#awards');
      section.hidden = !awards;   // only titles with verified award data show this section
      if (!awards) return;
      $('#awardHeroLabel').textContent = awards.hero.label;
      $('#awardHeroTitle').textContent = awards.hero.title;
      $('#awardHeroDetail').textContent = awards.hero.detail;
      $('#awardCounts').innerHTML = awards.counts.map((c) => `<div class="award-count"><strong>${c.value}</strong><span>${escapeHtml(c.label)}</span></div>`).join('');
      $('#awardList').replaceChildren(...awards.items.map((item) => {
        const li = document.createElement('li');
        li.className = `award-item${item.nominee ? ' award-item--nominee' : ''}${item.note ? ' award-item--note' : ''}`;
        li.innerHTML = `<span class="award-item__icon"><i class="bi ${item.note ? 'bi-stars' : item.nominee ? 'bi-award' : 'bi-trophy-fill'}"></i></span>
          <div><span class="award-item__status">${escapeHtml(item.status)}</span><p class="award-item__title">${escapeHtml(item.title)}</p></div>`;
        return li;
      }));
      $('#awardList').hidden = !awards.items.length;
    }

    function getMediaItems(movie, details) {
      if (details.media) return details.media;
      const items = [];
      if (movie.trailerUrl) items.push({ id: `${movie.id}-trailer`, type: 'Official Trailer', title: `${movie.title} – Official Trailer`, youtubeId: movie.trailerUrl.split('/embed/')[1] });
      else items.push({ id: `${movie.id}-trailer`, type: 'Official Trailer', title: `${movie.title} – Official Trailer`, search: `${movie.title} ${movie.releaseYear} official trailer` });
      items.push({ id: `${movie.id}-bts`, type: 'Behind the Scenes', title: `Making of ${movie.title}`, search: `${movie.title} ${movie.releaseYear} behind the scenes` });
      items.push({ id: `${movie.id}-featurette`, type: 'Featurette', title: `${movie.title} – Featurette`, search: `${movie.title} ${movie.releaseYear} featurette` });
      return items;
    }

    function renderMovieGallery(movie, details) {
      const media = getMediaItems(movie, details);
      detailState.media = media;
      $('#mediaTrack').replaceChildren(...media.map((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'media-card';
        btn.dataset.mediaId = item.id;
        const thumb = item.youtubeId ? `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg` : item.thumb ? backdropImage(item.thumb) : (movie.backdropUrl || movie.posterUrl);
        btn.innerHTML = `
          <div class="media-card__thumb" data-fallback-title="${escapeHtml(item.type)}">
            <img src="${thumb}" alt="" loading="lazy">
            <span class="media-card__type cv-badge ${item.youtubeId ? 'cv-badge--accent' : 'cv-badge--glass'}">${escapeHtml(item.type)}</span>
            ${item.youtubeId ? '' : '<span class="media-card__external"><i class="bi bi-box-arrow-up-right"></i> YouTube</span>'}
            ${item.duration ? `<span class="media-card__duration">${escapeHtml(item.duration)}</span>` : ''}
            <span class="media-card__play"><i class="bi bi-play-fill"></i></span>
          </div>
          <h3 class="media-card__title">${escapeHtml(item.title)}</h3>
          <p class="media-card__meta">${item.youtubeId ? 'Official video · Plays here' : 'Opens a YouTube search for official videos'}</p>`;
        btn.setAttribute('aria-label', `${item.type}: ${item.title}${item.youtubeId ? '' : ' (opens YouTube)'}`);
        return btn;
      }));

      const images = (details.gallery || [])
        .map((p, i) => ({ src: backdropOriginal(p), thumb: backdropImage(p), caption: `${movie.title} – Still ${i + 1}` }));
      if (!images.length) {
        if (movie.backdropUrl) images.push({ src: movie.backdropUrl.replace('/w1280/', '/original/'), thumb: movie.backdropUrl, caption: `${movie.title} – Backdrop` });
        images.push({ src: movie.posterUrl.replace('/w500/', '/original/'), thumb: movie.posterUrl, caption: `${movie.title} – Official poster` });
      }
      detailState.gallery = images;
      $('#galleryGrid').replaceChildren(...images.map((img, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'gallery-item';
        btn.dataset.galleryIndex = i;
        btn.dataset.fallbackTitle = img.caption;
        btn.setAttribute('aria-label', `Open image ${i + 1} of ${images.length}: ${img.caption}`);
        btn.innerHTML = `<img src="${img.thumb}" alt="${escapeHtml(img.caption)}" loading="lazy">`;
        return btn;
      }));
    }

    function renderNotFound(id) {
      $('#movieDetailContent').hidden = true;
      $('#movieNotFound').hidden = false;
      $('#floatingBar').hidden = true;
      const isSeries = Boolean(LIBRARY_EXTRAS[id]);
      if (isSeries) {
        $('#notFoundTitle').textContent = `${LIBRARY_EXTRAS[id].title} is a TV series`;
        $('#notFoundText').textContent = 'TV series detail pages are coming soon to CineVerse. In the meantime, explore our movie catalog.';
      }
      document.title = 'Movie Not Found – CineVerse';
    }

    /* =========================================================
       09. FAVORITES & WATCHLIST (shared keys with other pages)
       ========================================================= */
    function syncLibraryButtons() {
      const favorites = Store.read(STORAGE_KEYS.favorites);
      const watchlist = Store.read(STORAGE_KEYS.watchlist);
      $$('.js-favorite').forEach((btn) => {
        const on = favorites.includes(btn.dataset.movieId);
        btn.classList.toggle('is-active', on);
        btn.classList.toggle('is-fav-active', on && btn.classList.contains('btn-icon-circle'));
        btn.setAttribute('aria-pressed', String(on));
        const icon = btn.querySelector('i');
        if (icon) icon.className = `bi ${on ? 'bi-heart-fill' : 'bi-heart'}`;
        if (btn.classList.contains('btn-icon-circle')) btn.title = on ? 'Remove from favorites' : 'Add to favorites';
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

    function getLibraryItem(id) {
      const movie = getMovieById(id);
      if (movie) return { title: movie.title, poster: movie.posterUrl.replace('/w500/', '/w185/'), meta: `${movie.releaseYear} · Movie · ${formatRuntime(movie.duration)} · ★ ${movie.imdbRating}`, url: getDetailUrl(id) };
      const extra = LIBRARY_EXTRAS[id];
      if (extra) return { title: extra.title, poster: `${TMDB_IMAGE_BASE}/w185/${extra.poster}.jpg`, meta: `${extra.releaseYear} · ${extra.label} · ★ ${extra.imdbRating}`, url: `${getDetailUrl(id)}&type=series` };
      return { title: id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), poster: '', meta: 'Saved title', url: getDetailUrl(id) };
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
      showToast(added ? `${title} added to My List.` : `${title} removed from My List.`, { variant: added ? 'success' : 'info', icon: added ? 'bi-bookmark-check-fill' : 'bi-bookmark-dash' });
    }

    let activeListTab = 'watchlist';
    function renderMyList() {
      const container = $('#myListItems');
      const ids = Store.read(activeListTab === 'favorites' ? STORAGE_KEYS.favorites : STORAGE_KEYS.watchlist);
      if (!ids.length) {
        container.innerHTML = `<div class="list-empty"><i class="bi ${activeListTab === 'favorites' ? 'bi-heart' : 'bi-bookmark-plus'}"></i>
          <p class="mb-1 text-white fw-semibold">${activeListTab === 'favorites' ? 'No favorites yet' : 'Your list is empty'}</p>
          <small>Tap the ${activeListTab === 'favorites' ? 'heart' : '+'} icon on any title to save it here.</small></div>`;
        return;
      }
      container.innerHTML = ids.map((id) => {
        const item = getLibraryItem(id);
        return `<div class="list-item">${item.poster ? `<img src="${item.poster}" alt="" loading="lazy">` : ''}
          <div class="list-item__info"><a href="${item.url}">${escapeHtml(item.title)}</a><small>${escapeHtml(item.meta)}</small></div>
          <button class="list-item__remove" type="button" data-remove-id="${escapeHtml(id)}" data-remove-from="${activeListTab}" aria-label="Remove ${escapeHtml(item.title)}"><i class="bi bi-x-circle"></i></button></div>`;
      }).join('');
    }

    function initLibrary() {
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
      $$('[data-list-tab]').forEach((tab) => tab.addEventListener('click', () => {
        activeListTab = tab.dataset.listTab;
        $$('[data-list-tab]').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
        renderMyList();
      }));
      window.addEventListener('storage', (e) => {
        if ([STORAGE_KEYS.favorites, STORAGE_KEYS.watchlist].includes(e.key)) { syncLibraryButtons(); renderMyList(); }
        if (e.key === STORAGE_KEYS.watchHistory) renderWatchState();
      });
      syncLibraryButtons();
      renderMyList();
    }

    /* =========================================================
       10. WATCH HISTORY (cineverse.watchHistory – keyed by movie ID)
       Entry: { movieId, position, duration, percentage, lastWatched, completed }
       ========================================================= */
    function readWatchHistory() {
      const raw = Store.readObject(STORAGE_KEYS.watchHistory);
      const clean = {};
      Object.entries(raw).forEach(([id, e]) => {
        if (e && Number.isFinite(e.position) && Number.isFinite(e.duration) && e.duration > 0) clean[id] = e;
      });
      return clean;
    }
    const getWatchEntry = (movieId) => readWatchHistory()[movieId] || null;

    /** Persists the current player position. Uses the real HTML5 video duration, never the movie's listed runtime. */
    function saveWatchHistory({ movieId, position, duration }) {
      if (!movieId || !Number.isFinite(duration) || duration <= 0 || !Number.isFinite(position)) return null;
      const history = readWatchHistory();
      const previous = history[movieId];
      const percentage = clamp((position / duration) * 100, 0, 100);
      if (position < 1 && !previous) return null;
      const completed = percentage >= 95;
      history[movieId] = {
        movieId,
        position: completed ? duration : Math.round(position * 10) / 10,
        duration: Math.round(duration * 10) / 10,
        percentage: Math.round(percentage * 10) / 10,
        lastWatched: new Date().toISOString(),
        completed: completed || Boolean(previous && previous.completed && percentage < 1)
      };
      Store.write(STORAGE_KEYS.watchHistory, history);
      return history[movieId];
    }

    /** Returns the position to resume from (seconds), or 0. */
    function restoreWatchProgress(movieId) {
      const entry = getWatchEntry(movieId);
      if (!entry || entry.completed) return 0;
      return entry.position > 3 && entry.position < entry.duration - 3 ? entry.position : 0;
    }

    function renderWatchState() {
      const movie = detailState.movie;
      if (!movie) return;
      const entry = getWatchEntry(movie.id);
      const inProgress = entry && !entry.completed && entry.percentage >= 1;
      const label = entry?.completed ? 'Watch Again' : inProgress ? 'Continue Watching' : 'Watch Now';
      $$('[data-watch-label]').forEach((el) => (el.textContent = label));
      $('#heroWatchedChip').hidden = !entry?.completed;

      const panel = $('#resumePanel');
      panel.hidden = !inProgress;
      const fp = $('#floatingProgress');
      fp.hidden = !inProgress;
      if (inProgress) {
        const pct = Math.round(entry.percentage);
        $('#resumeBarFill').style.width = `${pct}%`;
        $('.resume-bar').setAttribute('aria-valuenow', pct);
        $('#resumeText').innerHTML = `<strong>${pct}% watched</strong> · ${formatRemaining(entry.duration - entry.position)} left of the demo video · ${formatClock(entry.position)} / ${formatClock(entry.duration)}`;
        $('span', fp).style.width = `${pct}%`;
      }
    }

    /* =========================================================
       11. VIDEO PLAYER (independent module; depends only on config)
       ========================================================= */
    const QUALITY_LADDER = [2160, 1080, 720, 480, 360];
    const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const player = {
      ready: false, open: false, config: null, video: null, root: null, overlay: null,
      sourceIndex: 0, pendingSeek: null, hideTimer: null, lastSave: 0, opener: null, seeking: false,
      clickTimer: null, subtitle: 'off', lastSubtitle: 'en', qualityId: 'source', tracks: {}, feedbackTimer: null
    };

    function readPlayerPrefs() {
      const p = Store.readObject(STORAGE_KEYS.playerPrefs);
      return {
        volume: Number.isFinite(p.volume) ? clamp(p.volume, 0, 1) : 1,
        muted: Boolean(p.muted),
        speed: SPEEDS.includes(p.speed) ? p.speed : 1,
        subtitle: ['off', 'en', 'tr'].includes(p.subtitle) ? p.subtitle : 'off'
      };
    }
    function writePlayerPrefs() {
      const v = player.video;
      Store.write(STORAGE_KEYS.playerPrefs, { volume: v.volume, muted: v.muted, speed: v.playbackRate, subtitle: player.subtitle });
    }

    function initializeVideoPlayer() {
      try {
        player.overlay = $('#moviePlayer');
        player.root = $('#playerRoot');
        player.video = $('#playerVideo');
        const v = player.video;
        if (typeof v.play !== 'function') throw new Error('HTML5 video not supported');

        const prefs = readPlayerPrefs();
        v.volume = prefs.volume;
        v.muted = prefs.muted;
        v.playbackRate = prefs.speed;
        v.defaultPlaybackRate = prefs.speed;
        player.subtitle = prefs.subtitle;
        if (prefs.subtitle !== 'off') player.lastSubtitle = prefs.subtitle;

        // Media events
        v.addEventListener('loadstart', () => setLoading(true));
        v.addEventListener('waiting', () => setLoading(true, 'Buffering'));
        v.addEventListener('seeking', () => setLoading(true, 'Buffering'));
        ['canplay', 'playing', 'seeked'].forEach((ev) => v.addEventListener(ev, () => setLoading(false)));
        v.addEventListener('loadedmetadata', onMetadataLoaded);
        v.addEventListener('play', updatePlayState);
        v.addEventListener('pause', () => { updatePlayState(); persistProgress(); });
        v.addEventListener('playing', () => { player.root.classList.add('has-started'); $('#playerAutoplayHint').hidden = true; scheduleIdle(); });
        v.addEventListener('timeupdate', () => {
          if (!player.seeking) updatePlaybackProgress();
          if (Date.now() - player.lastSave > 5000 && !v.paused) persistProgress();
        });
        v.addEventListener('progress', updateBuffered);
        v.addEventListener('durationchange', updatePlaybackProgress);
        v.addEventListener('volumechange', updateVolumeUi);
        v.addEventListener('ratechange', () => { renderPlayerMenu(); writePlayerPrefs(); });
        v.addEventListener('ended', () => { persistProgress(); updatePlayState(); showPlayerFeedback('bi-check2-circle', 'Finished'); });
        v.addEventListener('error', onVideoError);

        // Controls
        $('#playerCenterBtn').addEventListener('click', togglePlayback);
        $('#playerPlayBtn').addEventListener('click', togglePlayback);
        $('#playerRewindBtn').addEventListener('click', () => skip(-10));
        $('#playerForwardBtn').addEventListener('click', () => skip(10));
        $('#playerMuteBtn').addEventListener('click', toggleMute);
        $('#playerVolume').addEventListener('input', (e) => { v.volume = Number(e.target.value); v.muted = v.volume === 0; });
        $('#playerFullscreenBtn').addEventListener('click', toggleFullscreen);
        $('#playerSettingsBtn').addEventListener('click', (e) => { e.stopPropagation(); togglePlayerMenu(); });
        $('#playerCcBtn').addEventListener('click', () => changeSubtitleTrack(player.subtitle === 'off' ? player.lastSubtitle : 'off', { announce: true }));
        $('#playerRetry').addEventListener('click', retryPlayback);
        $$('[data-player-close]').forEach((b) => b.addEventListener('click', closeMoviePlayer));
        $('#playerMenu').addEventListener('click', onMenuClick);

        if (document.pictureInPictureEnabled && !v.disablePictureInPicture) {
          $('#playerPipBtn').hidden = false;
          $('#playerPipBtn').addEventListener('click', togglePictureInPicture);
        }

        // Stage: click = play/pause, double-click = fullscreen, tap (touch) = show controls
        const stage = $('#playerStage');
        stage.addEventListener('click', (e) => {
          if (player.lastPointer === 'touch' && player.root.classList.contains('is-idle')) { showControls(); return; }
          clearTimeout(player.clickTimer);
          player.clickTimer = setTimeout(togglePlayback, 220);
        });
        stage.addEventListener('dblclick', () => { clearTimeout(player.clickTimer); toggleFullscreen(); });
        player.root.addEventListener('pointerdown', (e) => { player.lastPointer = e.pointerType; });
        ['mousemove', 'pointerdown', 'touchstart'].forEach((ev) => player.root.addEventListener(ev, showControls, { passive: true }));
        player.root.addEventListener('click', (e) => { if (!e.target.closest('#playerMenu, #playerSettingsBtn')) closePlayerMenu(); });

        initSeekBar();
        document.addEventListener('keydown', onPlayerKeydown);
        ['fullscreenchange', 'webkitfullscreenchange'].forEach((ev) => document.addEventListener(ev, updateFullscreenUi));
        window.addEventListener('pagehide', persistProgress);

        updateVolumeUi();
        renderPlayerMenu();
        player.ready = true;
      } catch (err) {
        console.warn('[CineVerse] Custom player failed to initialize, using native controls.', err);
        enableNativeFallback();
      }
    }

    function enableNativeFallback() {
      player.root = player.root || $('#playerRoot');
      player.video = player.video || $('#playerVideo');
      player.overlay = player.overlay || $('#moviePlayer');
      player.video.controls = true;
      player.root.classList.add('is-native');
      $$('[data-player-close]').forEach((b) => (b.onclick = closeMoviePlayer));
      player.ready = true;
      player.native = true;
    }

    function loadPlayerSource(config) {
      const v = player.video;
      const sameMovie = player.config && player.config.movieId === config.movieId && v.currentSrc;
      player.config = config;
      $('#playerTitle').textContent = detailState.movie.title;
      $('#playerSubtitle').textContent = `Demo video · ${config.demoCredit}`;
      $('#playerPoster img').src = config.posterUrl;
      v.poster = config.posterUrl;
      if (sameMovie && !player.root.classList.contains('has-error')) return false;
      player.sourceIndex = 0;
      player.root.classList.remove('has-error', 'has-started');
      $('#playerError').hidden = true;
      v.preload = 'auto';
      v.src = getActiveSourceUrl();
      v.load();
      return true;
    }

    function getActiveSourceUrl() {
      const quality = player.config.availableQualities.find((q) => q.id === player.qualityId);
      return (quality && quality.src) || player.config.videoSources[player.sourceIndex].src;
    }

    /** Opens the full-screen cinematic player. */
    function openMoviePlayer({ startOver = false } = {}) {
      if (!detailState.movie) return;
      if (!player.ready) initializeVideoPlayer();
      const v = player.video;
      const config = getPlayerConfig(detailState.movie);
      player.opener = document.activeElement;

      player.overlay.hidden = false;
      requestAnimationFrame(() => player.overlay.classList.add('is-open'));
      document.documentElement.classList.add('player-open');
      document.body.classList.add('overlay-open');
      player.open = true;

      const freshLoad = loadPlayerSource(config);
      const resumeAt = startOver ? 0 : restoreWatchProgress(config.movieId);
      if (v.readyState >= 1 && !freshLoad) {
        if (startOver || resumeAt) v.currentTime = resumeAt;
      } else {
        player.pendingSeek = resumeAt;
      }
      if (resumeAt > 0) showPlayerFeedback('bi-clock-history', `Resuming at ${formatClock(resumeAt)}`);
      if (startOver) showPlayerFeedback('bi-arrow-counterclockwise', 'Starting over');

      showControls();
      setTimeout(() => $('#playerPlayBtn').focus({ preventScroll: true }), 60);
      attemptPlay();
    }

    function attemptPlay() {
      const p = player.video.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (err && err.name === 'NotAllowedError') $('#playerAutoplayHint').hidden = false;
          updatePlayState();
        });
      }
    }

    /** Closes the player, pauses playback, saves progress and restores scrolling + focus. */
    function closeMoviePlayer() {
      if (!player.open) return;
      const v = player.video;
      v.pause();
      const saved = persistProgress();
      closePlayerMenu();
      if (getFullscreenElement()) exitFullscreen();
      if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
      player.overlay.classList.remove('is-open');
      document.documentElement.classList.remove('player-open');
      document.body.classList.remove('overlay-open');
      player.open = false;
      clearTimeout(player.hideTimer);
      setTimeout(() => { if (!player.open) player.overlay.hidden = true; }, 360);
      renderWatchState();
      if (saved && saved.position > 2) showToast(saved.completed ? 'Marked as watched.' : `Stopped at ${formatClock(saved.position)}.`, { title: 'Playback progress saved', variant: 'success', icon: 'bi-clock-history' });
      if (player.opener && document.contains(player.opener)) player.opener.focus({ preventScroll: true });
    }

    function persistProgress() {
      const v = player.video;
      if (!player.config || !v) return null;
      player.lastSave = Date.now();
      return saveWatchHistory({ movieId: player.config.movieId, position: v.currentTime, duration: v.duration });
    }

    function togglePlayback() {
      const v = player.video;
      if (player.root.classList.contains('has-error')) return;
      if (v.paused || v.ended) {
        if (v.ended) v.currentTime = 0;
        attemptPlay();
        showPlayerFeedback('bi-play-fill', '');
      } else {
        v.pause();
        showPlayerFeedback('bi-pause-fill', '');
      }
    }

    function skip(seconds) {
      const v = player.video;
      if (!Number.isFinite(v.duration)) return;
      v.currentTime = clamp(v.currentTime + seconds, 0, v.duration);
      showPlayerFeedback(seconds < 0 ? 'bi-skip-backward-fill' : 'bi-skip-forward-fill', `${seconds > 0 ? '+' : '−'}${Math.abs(seconds)}s`);
      updatePlaybackProgress();
    }

    function toggleMute() {
      const v = player.video;
      v.muted = !v.muted;
      if (!v.muted && v.volume === 0) v.volume = 0.5;
      showPlayerFeedback(v.muted ? 'bi-volume-mute-fill' : 'bi-volume-up-fill', v.muted ? 'Muted' : `${Math.round(v.volume * 100)}%`);
    }

    function changeVolume(delta) {
      const v = player.video;
      v.volume = clamp(Math.round((v.volume + delta) * 100) / 100, 0, 1);
      v.muted = v.volume === 0;
      showPlayerFeedback(v.volume === 0 ? 'bi-volume-mute-fill' : 'bi-volume-up-fill', `${Math.round(v.volume * 100)}%`);
    }

    function changePlaybackSpeed(rate) {
      if (!SPEEDS.includes(rate)) return;
      player.video.playbackRate = rate;
      player.video.defaultPlaybackRate = rate;
      showPlayerFeedback('bi-speedometer2', `${rate}x`);
    }

    /** Subtitles: real TextTracks with demo VTTCues, switched via TextTrack.mode. */
    function ensureSubtitleTracks() {
      const v = player.video;
      if (!Number.isFinite(v.duration) || Object.keys(player.tracks).length || typeof v.addTextTrack !== 'function') return;
      const Cue = window.VTTCue || window.TextTrackCue;
      player.config.subtitleTracks.forEach((cfg) => {
        const track = v.addTextTrack('subtitles', `${cfg.label} (Demo)`, cfg.srclang);
        track.mode = 'disabled';
        let i = 0;
        for (let t = 1; t < v.duration - 1; t += 6) {
          try {
            const cue = new Cue(t, Math.min(t + 4.5, v.duration), cfg.cues[i % cfg.cues.length]);
            if ('line' in cue) cue.line = -4;
            track.addCue(cue);
          } catch (e) { break; }
          i++;
        }
        player.tracks[cfg.id] = track;
      });
    }

    function changeSubtitleTrack(id, { announce = false } = {}) {
      ensureSubtitleTracks();
      player.subtitle = id;
      if (id !== 'off') player.lastSubtitle = id;
      Object.entries(player.tracks).forEach(([trackId, track]) => (track.mode = trackId === id ? 'showing' : 'disabled'));
      const cc = $('#playerCcBtn');
      cc.classList.toggle('is-active', id !== 'off');
      cc.setAttribute('aria-pressed', String(id !== 'off'));
      renderPlayerMenu();
      writePlayerPrefs();
      if (announce) {
        const label = player.config?.subtitleTracks.find((t) => t.id === id)?.label;
        showPlayerFeedback('bi-badge-cc', id === 'off' ? 'Subtitles off' : `${label} (demo)`);
      }
    }

    function changeQuality(id) {
      const q = player.config.availableQualities.find((x) => x.id === id);
      if (!q || id === player.qualityId) return;
      // Only switches when the backend provides a distinct rendition URL.
      const v = player.video;
      const time = v.currentTime, wasPlaying = !v.paused;
      player.qualityId = id;
      if (q.src) { v.src = q.src; player.pendingSeek = time; v.load(); if (wasPlaying) attemptPlay(); }
      renderPlayerMenu();
    }

    function onMetadataLoaded() {
      const v = player.video;
      player.config.duration = v.duration;
      const source = player.config.availableQualities.find((q) => q.id === 'source');
      if (source && v.videoHeight) { source.height = v.videoHeight; source.label = `${v.videoHeight}p`; }
      if (player.pendingSeek) { try { v.currentTime = player.pendingSeek; } catch (e) { /* ignore */ } }
      player.pendingSeek = null;
      ensureSubtitleTracks();
      changeSubtitleTrack(player.subtitle);
      updatePlaybackProgress();
      renderPlayerMenu();
    }

    function onVideoError() {
      const v = player.video;
      if (!player.config) return;
      const time = v.currentTime;
      if (player.sourceIndex < player.config.videoSources.length - 1) {
        player.sourceIndex++;
        player.pendingSeek = time || player.pendingSeek;
        v.src = player.config.videoSources[player.sourceIndex].src;
        v.load();
        if (player.open) attemptPlay();
        return;
      }
      setLoading(false);
      player.root.classList.add('has-error');
      $('#playerError').hidden = false;
      $('#playerErrorText').textContent = navigator.onLine === false
        ? 'You appear to be offline. Reconnect to the internet and try again.'
        : 'The demo video couldn\'t be loaded from any available source. Check your connection or try again in a moment.';
    }

    function retryPlayback() {
      const v = player.video;
      player.sourceIndex = 0;
      player.root.classList.remove('has-error');
      $('#playerError').hidden = true;
      player.pendingSeek = restoreWatchProgress(player.config.movieId);
      v.src = getActiveSourceUrl();
      v.load();
      attemptPlay();
    }

    function setLoading(on, label = 'Loading') {
      player.root.classList.toggle('is-loading', on && player.open);
      $('#playerBufferLabel').textContent = label;
    }

    function updatePlayState() {
      const v = player.video;
      const playing = !v.paused && !v.ended;
      player.root.classList.toggle('is-playing', playing);
      const icon = playing ? 'bi-pause-fill' : 'bi-play-fill';
      $('#playerPlayBtn i').className = `bi ${icon}`;
      $('#playerPlayBtn').setAttribute('aria-label', playing ? 'Pause (K)' : 'Play (K)');
      $('#playerCenterBtn i').className = `bi ${v.ended ? 'bi-arrow-counterclockwise' : 'bi-play-fill'}`;
      $('#playerCenterBtn').setAttribute('aria-label', v.ended ? 'Replay' : 'Play');
      if (playing) scheduleIdle(); else showControls(true);
    }

    function updatePlaybackProgress() {
      const v = player.video;
      const duration = Number.isFinite(v.duration) ? v.duration : 0;
      const pct = duration ? (v.currentTime / duration) * 100 : 0;
      $('#seekPlayed').style.width = `${pct}%`;
      $('#seekThumb').style.left = `${pct}%`;
      $('#playerCurrent').textContent = formatClock(v.currentTime);
      $('#playerDuration').textContent = formatClock(duration);
      const seek = $('#playerSeek');
      seek.setAttribute('aria-valuenow', Math.round(pct));
      seek.setAttribute('aria-valuetext', `${formatClock(v.currentTime)} of ${formatClock(duration)}`);
      updateBuffered();
    }

    function updateBuffered() {
      const v = player.video;
      if (!Number.isFinite(v.duration) || !v.buffered.length) return;
      let end = 0;
      for (let i = 0; i < v.buffered.length; i++) {
        if (v.buffered.start(i) <= v.currentTime + 0.5) end = Math.max(end, v.buffered.end(i));
      }
      $('#seekBuffered').style.width = `${(end / v.duration) * 100}%`;
    }

    function updateVolumeUi() {
      const v = player.video;
      const level = v.muted ? 0 : v.volume;
      const slider = $('#playerVolume');
      slider.value = level;
      slider.style.setProperty('--fill', `${level * 100}%`);
      slider.setAttribute('aria-valuetext', `${Math.round(level * 100)}%`);
      $('#playerMuteBtn i').className = `bi ${level === 0 ? 'bi-volume-mute-fill' : level < 0.5 ? 'bi-volume-down-fill' : 'bi-volume-up-fill'}`;
      $('#playerMuteBtn').setAttribute('aria-label', v.muted ? 'Unmute (M)' : 'Mute (M)');
      writePlayerPrefs();
    }

    function initSeekBar() {
      const seek = $('#playerSeek');
      const ratioAt = (clientX) => { const r = seek.getBoundingClientRect(); return clamp((clientX - r.left) / r.width, 0, 1); };
      const preview = (ratio) => {
        const d = player.video.duration;
        $('#seekTooltip').textContent = formatClock(ratio * (Number.isFinite(d) ? d : 0));
        $('#seekTooltip').style.left = `${ratio * 100}%`;
        $('#seekHover').style.width = `${ratio * 100}%`;
      };
      seek.addEventListener('pointermove', (e) => {
        const ratio = ratioAt(e.clientX);
        preview(ratio);
        if (player.seeking) { $('#seekPlayed').style.width = `${ratio * 100}%`; $('#seekThumb').style.left = `${ratio * 100}%`; $('#playerCurrent').textContent = formatClock(ratio * player.video.duration); }
      });
      seek.addEventListener('pointerdown', (e) => {
        if (!Number.isFinite(player.video.duration)) return;
        player.seeking = true;
        seek.classList.add('is-dragging');
        seek.setPointerCapture(e.pointerId);
        const ratio = ratioAt(e.clientX);
        preview(ratio);
        $('#seekPlayed').style.width = `${ratio * 100}%`;
        $('#seekThumb').style.left = `${ratio * 100}%`;
      });
      const finish = (e) => {
        if (!player.seeking) return;
        player.seeking = false;
        seek.classList.remove('is-dragging');
        player.video.currentTime = ratioAt(e.clientX) * player.video.duration;
        updatePlaybackProgress();
        persistProgress();
      };
      seek.addEventListener('pointerup', finish);
      seek.addEventListener('pointercancel', () => { player.seeking = false; seek.classList.remove('is-dragging'); updatePlaybackProgress(); });
      seek.addEventListener('keydown', (e) => {
        if (e.key === 'Home') { e.preventDefault(); player.video.currentTime = 0; }
        if (e.key === 'End') { e.preventDefault(); player.video.currentTime = Math.max(0, player.video.duration - 1); }
      });
    }

    /* Fullscreen with vendor fallbacks (incl. iOS video fullscreen) */
    const getFullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
    function exitFullscreen() {
      const exit = document.exitFullscreen || document.webkitExitFullscreen;
      if (exit) { const r = exit.call(document); if (r && r.catch) r.catch(() => {}); }
    }
    function toggleFullscreen() {
      if (getFullscreenElement()) { exitFullscreen(); return; }
      const el = player.overlay;
      const request = el.requestFullscreen || el.webkitRequestFullscreen;
      if (request) {
        const r = request.call(el);
        if (r && r.catch) r.catch(() => showPlayerFeedback('bi-fullscreen', 'Fullscreen unavailable'));
      } else if (player.video.webkitEnterFullscreen) {
        player.video.webkitEnterFullscreen();
      } else {
        showPlayerFeedback('bi-fullscreen', 'Fullscreen not supported');
      }
    }
    function updateFullscreenUi() {
      const on = Boolean(getFullscreenElement());
      $('#playerFullscreenBtn i').className = `bi ${on ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'}`;
      $('#playerFullscreenBtn').setAttribute('aria-label', on ? 'Exit fullscreen (F)' : 'Fullscreen (F)');
    }

    function togglePictureInPicture() {
      if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {});
      else player.video.requestPictureInPicture().catch(() => showPlayerFeedback('bi-pip', 'Picture-in-Picture unavailable'));
    }

    /* Settings menu */
    function renderPlayerMenu() {
      if (!player.video) return;
      const opt = (attrs, label, checked, disabled = false, note = '') =>
        `<button class="player-menu__option" type="button" role="menuitemradio" aria-checked="${checked}" ${disabled ? 'disabled' : ''} ${attrs}><span>${label}${note ? ` <small>${note}</small>` : ''}</span></button>`;
      $('#menuSpeed').innerHTML = SPEEDS.map((s) => opt(`data-speed="${s}"`, s === 1 ? 'Normal (1x)' : `${s}x`, player.video.playbackRate === s)).join('');
      const tracks = player.config ? player.config.subtitleTracks : getPlayerConfig(detailState.movie || ALL_MOVIES[0]).subtitleTracks;
      $('#menuSubtitles').innerHTML = opt('data-subtitle="off"', 'Off', player.subtitle === 'off') +
        tracks.map((t) => opt(`data-subtitle="${t.id}"`, t.label, player.subtitle === t.id, false, 'Demo')).join('');

      const qualities = player.config ? player.config.availableQualities : [];
      const available = qualities.filter((q) => q.height || q.id === 'source');
      const ladder = QUALITY_LADDER.filter((h) => !available.some((q) => q.height === h));
      $('#menuQuality').innerHTML =
        available.map((q) => opt(`data-quality="${q.id}"`, q.height ? `${q.height}p` : 'Demo source', player.qualityId === q.id, false, q.id === 'source' ? 'Current' : '')).join('') +
        ladder.map((h) => opt(`data-quality-unavailable="${h}"`, h === 2160 ? '2160p (4K)' : `${h}p`, false, true, 'Not in demo')).join('');
      const src = available.find((q) => q.id === 'source');
      $('#menuQualityNote').textContent = src && src.height
        ? `The demo provides a single ${src.height}p file. Other resolutions will appear when the backend supplies them.`
        : 'Only the demo source\'s resolution is available.';
    }
    function onMenuClick(e) {
      e.stopPropagation(); // options re-render on change; keep the outside-click handler from closing the menu
      const btn = e.target.closest('.player-menu__option');
      if (!btn || btn.disabled) return;
      if (btn.dataset.speed) changePlaybackSpeed(Number(btn.dataset.speed));
      if (btn.dataset.subtitle) changeSubtitleTrack(btn.dataset.subtitle, { announce: true });
      if (btn.dataset.quality) changeQuality(btn.dataset.quality);
    }
    function togglePlayerMenu() {
      const menu = $('#playerMenu');
      if (menu.hidden) {
        renderPlayerMenu();
        menu.hidden = false;
        $('#playerSettingsBtn').setAttribute('aria-expanded', 'true');
        showControls(true);
        $('.player-menu__option[aria-checked="true"]', menu)?.focus();
      } else closePlayerMenu();
    }
    function closePlayerMenu() {
      const menu = $('#playerMenu');
      if (menu.hidden) return false;
      menu.hidden = true;
      $('#playerSettingsBtn').setAttribute('aria-expanded', 'false');
      scheduleIdle();
      return true;
    }

    /* Controls visibility */
    function showControls(persist = false) {
      if (!player.root) return;
      player.root.classList.remove('is-idle');
      clearTimeout(player.hideTimer);
      if (!persist) scheduleIdle();
    }
    function scheduleIdle() {
      clearTimeout(player.hideTimer);
      player.hideTimer = setTimeout(() => {
        if (player.open && !player.video.paused && $('#playerMenu').hidden && !player.seeking) player.root.classList.add('is-idle');
      }, 3000);
    }

    function showPlayerFeedback(icon, text) {
      const fb = $('#playerFeedback');
      $('i', fb).className = `bi ${icon}`;
      $('span', fb).textContent = text;
      fb.classList.add('is-visible');
      clearTimeout(player.feedbackTimer);
      player.feedbackTimer = setTimeout(() => fb.classList.remove('is-visible'), 700);
    }

    /* Keyboard shortcuts – active only while the player is open */
    function onPlayerKeydown(e) {
      if (!player.open || player.native) {
        if (player.open && e.key === 'Escape') closeMoviePlayer();
        return;
      }
      const t = e.target;
      if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) && t.id !== 'playerVolume') return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const inMenu = t && t.closest && t.closest('#playerMenu');

      switch (key) {
        case ' ':
        case 'k':
          if (t && t.tagName === 'BUTTON' && key === ' ' && t.id !== 'playerPlayBtn' && t.id !== 'playerCenterBtn') return; // let buttons activate
          e.preventDefault(); togglePlayback(); break;
        case 'ArrowLeft': if (inMenu) return; e.preventDefault(); skip(-10); break;
        case 'ArrowRight': if (inMenu) return; e.preventDefault(); skip(10); break;
        case 'ArrowUp': if (inMenu) return; e.preventDefault(); changeVolume(0.1); break;
        case 'ArrowDown': if (inMenu) return; e.preventDefault(); changeVolume(-0.1); break;
        case 'm': e.preventDefault(); toggleMute(); break;
        case 'f': e.preventDefault(); toggleFullscreen(); break;
        case 'c': e.preventDefault(); changeSubtitleTrack(player.subtitle === 'off' ? player.lastSubtitle : 'off', { announce: true }); break;
        case 'Escape':
          e.preventDefault();
          if (closePlayerMenu()) { $('#playerSettingsBtn').focus(); break; }
          closeMoviePlayer(); break;
        case 'Tab': trapFocus(e, player.root); break;
        default: return;
      }
      showControls();
    }

    function trapFocus(e, container) {
      const focusables = $$('button:not([disabled]):not([hidden]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!focusables.length) return;
      const first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }

    /* =========================================================
       12. TRAILER MODAL (separate from movie playback history)
       ========================================================= */
    let trailerModal = null;
    function openTrailer({ title, subtitle, youtubeId, search }) {
      const frame = $('#trailerFrame');
      const fallback = $('#trailerFallback');
      $('#trailerTitle').textContent = title;
      $('#trailerSubtitle').textContent = subtitle || '';
      const externalUrl = youtubeId ? `https://www.youtube.com/watch?v=${youtubeId}` : youtubeSearchUrl(search || title);
      $('#trailerExternal').href = externalUrl;
      $('#trailerFallbackLink').href = externalUrl;
      frame.replaceChildren();
      if (youtubeId) {
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
        iframe.title = title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.appendChild(iframe);
        frame.hidden = false; fallback.hidden = true;
      } else {
        frame.hidden = true; fallback.hidden = false;
        $('#trailerFallbackText').textContent = 'An embeddable official video isn\'t available in this demo. Open YouTube to watch the official videos.';
      }
      trailerModal.show();
    }

    function openMovieTrailer() {
      const movie = detailState.movie;
      const first = (detailState.media || []).find((m) => m.youtubeId);
      openTrailer({
        title: `${movie.title} – Official Trailer`,
        subtitle: `${movie.releaseYear} · ${movie.genres.slice(0, 2).join(' · ')}`,
        youtubeId: first ? first.youtubeId : null,
        search: `${movie.title} ${movie.releaseYear} official trailer`
      });
    }

    function initTrailerModal() {
      trailerModal = new bootstrap.Modal('#trailerModal');
      $('#trailerModal').addEventListener('hidden.bs.modal', () => $('#trailerFrame').replaceChildren()); // stops playback
      $('#mediaTrack').addEventListener('click', (e) => {
        const card = e.target.closest('[data-media-id]');
        if (!card) return;
        const item = detailState.media.find((m) => m.id === card.dataset.mediaId);
        if (!item) return;
        if (!item.youtubeId) { window.open(youtubeSearchUrl(item.search), '_blank', 'noopener'); return; }
        openTrailer({ title: item.title, subtitle: item.type, youtubeId: item.youtubeId });
      });
    }

    /* =========================================================
       13. IMAGE LIGHTBOX
       ========================================================= */
    const lightbox = { index: 0, opener: null };
    function openLightbox(index) {
      lightbox.opener = document.activeElement;
      const el = $('#lightbox');
      el.hidden = false;
      requestAnimationFrame(() => el.classList.add('is-open'));
      document.documentElement.classList.add('player-open');
      document.body.classList.add('overlay-open');
      showLightboxImage(index);
      $('#lightboxClose').focus();
    }
    function showLightboxImage(index) {
      const images = detailState.gallery;
      lightbox.index = (index + images.length) % images.length;
      const img = images[lightbox.index];
      const node = $('#lightboxImage');
      node.src = img.src;
      node.alt = img.caption;
      node.style.animation = 'none'; void node.offsetWidth; node.style.animation = '';
      $('#lightboxIndex').textContent = lightbox.index + 1;
      $('#lightboxTotal').textContent = images.length;
      $('#lightboxCaption').textContent = img.caption;
      const single = images.length < 2;
      $('#lightboxPrev').hidden = single; $('#lightboxNext').hidden = single;
    }
    function closeLightbox() {
      const el = $('#lightbox');
      if (el.hidden) return;
      el.classList.remove('is-open');
      document.documentElement.classList.remove('player-open');
      document.body.classList.remove('overlay-open');
      setTimeout(() => { el.hidden = true; }, 350);
      if (lightbox.opener) lightbox.opener.focus({ preventScroll: true });
    }
    function initLightbox() {
      $('#galleryGrid').addEventListener('click', (e) => {
        const item = e.target.closest('[data-gallery-index]');
        if (item) openLightbox(Number(item.dataset.galleryIndex));
      });
      $('#lightboxPrev').addEventListener('click', () => showLightboxImage(lightbox.index - 1));
      $('#lightboxNext').addEventListener('click', () => showLightboxImage(lightbox.index + 1));
      $('#lightboxClose').addEventListener('click', closeLightbox);
      $('#lightbox').addEventListener('click', (e) => { if (e.target.classList.contains('lightbox__stage')) closeLightbox(); });
      document.addEventListener('keydown', (e) => {
        if ($('#lightbox').hidden) return;
        if (e.key === 'ArrowLeft') showLightboxImage(lightbox.index - 1);
        else if (e.key === 'ArrowRight') showLightboxImage(lightbox.index + 1);
        else if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'Tab') trapFocus(e, $('#lightbox'));
      });
    }

    /* =========================================================
       14. AI INSIGHTS (simulated – predefined & metadata-driven)
       ========================================================= */
    function getSimilarMovies(movie, limit = 8) {
      return ALL_MOVIES
        .filter((m) => m.id !== movie.id)
        .map((m) => {
          const shared = m.genres.filter((g) => movie.genres.includes(g)).length;
          const sharedTags = m.tags.filter((t) => movie.tags.includes(t)).length;
          let score = shared * 10 + sharedTags * 5 + m.imdbRating * 1.5 + m.popularity * 0.08;
          if (m.director === movie.director) score += 4;
          if (movie.genres[0] && m.genres[0] === movie.genres[0]) score += 6;
          return { m, score, shared };
        })
        .filter((r) => r.shared > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((r) => r.m);
    }

    function aiParagraphs(list) { return list.map((t) => `<p>${escapeHtml(t)}</p>`).join(''); }
    function aiList(list) { return `<ul>${list.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>`; }
    function aiMovieTiles(movies) {
      return `<div class="ai-mini-movies">${movies.map((m) => `
        <a class="ai-mini-movie" href="${getDetailUrl(m.id)}"><img src="${m.posterUrl.replace('/w500/', '/w185/')}" alt="" loading="lazy">
          <span><strong>${escapeHtml(m.title)}</strong><small>${m.releaseYear} · ★ ${m.imdbRating}</small></span></a>`).join('')}</div>`;
    }

    function buildInsight(type, movie, details) {
      const ai = details.ai || {};
      const genres = movie.genres.map((g) => g.toLowerCase());
      switch (type) {
        case 'watch':
          return { title: 'Should I Watch This?', html: ai.shouldWatch ? aiParagraphs(ai.shouldWatch) : aiParagraphs([
            `${movie.title} is a ${genres.join(', ')} film from ${movie.director} with an IMDb rating of ${movie.imdbRating}${movie.imdbRating >= 8 ? ', which places it among the most admired titles in our catalog' : ''}.`,
            `You'll likely enjoy it if you're drawn to ${genres.slice(0, 2).join(' and ')} stories${movie.tags.length ? `, especially ones with ${movie.tags.slice(0, 2).map((t) => t.replace('-', ' ')).join(' and ')} qualities` : ''}. At ${formatRuntime(movie.duration)}, it ${movie.duration > 150 ? 'is an immersive commitment, best saved for a relaxed evening' : 'fits comfortably into a single evening'}.`,
            `It's rated ${movie.ageRating}, so check whether that suits everyone watching with you.`
          ]) };
        case 'similar': {
          const similar = getSimilarMovies(movie, 4);
          return { title: 'Similar Movies for My Taste', html: `<p>Based on shared genres (${escapeHtml(movie.genres.join(', '))}), tone and viewer ratings, here's where to go next:</p>${aiMovieTiles(similar)}<p class="mb-0">Each pick shares at least one genre with ${escapeHtml(movie.title)} and scores well with audiences who enjoyed it.</p>` };
        }
        case 'details':
          return { title: 'Hidden Details & Easter Eggs', html: ai.easterEggs ? aiList(ai.easterEggs) : aiList([
            `${movie.title} was directed by ${movie.director} and released on ${formatDate(movie.releaseDate)}.`,
            `It was produced in ${movie.country}, with ${movie.language} as its original language.`,
            movie.isAwardWinning ? 'It is a recognized award winner, a favorite of critics as well as audiences.' : 'It has built a loyal following among viewers since its release.',
            'Detailed behind-the-scenes trivia is included for featured titles such as Interstellar in this demo.'
          ]) };
        case 'explain':
          return {
            title: 'Explain the Movie', spoiler: true,
            html: ai.explain ? aiParagraphs(ai.explain) : aiParagraphs([
              `A full spoiler breakdown for ${movie.title} isn't included in this frontend demo yet.`,
              'In production, this panel would be generated from editorial analysis stored for each title. Try it on Interstellar to see a complete example.'
            ])
          };
        default: return null;
      }
    }

    function answerQuestion(question, movie, details) {
      const q = question.toLowerCase();
      const ai = details.ai || {};
      if (/(ending|explain|meaning|what happen|tesseract|plot)/.test(q)) return buildInsight('explain', movie, details);
      if (/(similar|like this|recommend|what else|other movies)/.test(q)) return buildInsight('similar', movie, details);
      if (/(family|kids|child|children|suitable|age|appropriate)/.test(q)) {
        return { title: 'Is it suitable for family viewing?', html: `<p>${escapeHtml(ai.family || `${movie.title} is rated ${movie.ageRating}. ${['G', 'PG'].includes(movie.ageRating) ? 'It is generally suitable for family viewing.' : movie.ageRating === 'PG-13' ? 'Some material may be inappropriate for children under 13.' : 'It is intended for mature audiences.'} Runtime is ${formatRuntime(movie.duration)}.`)}</p>` };
      }
      if (/(masterpiece|why.*(good|great|loved|acclaimed)|worth|best)/.test(q)) {
        return { title: `Why is ${movie.title} so highly regarded?`, html: `<p>${escapeHtml(ai.masterpiece || `${movie.title} holds an IMDb rating of ${movie.imdbRating}${movie.isAwardWinning ? ' and has earned major awards recognition' : ''}. Viewers often praise ${movie.director}'s direction and its ${movie.genres[0].toLowerCase()} storytelling.`)}</p>` };
      }
      if (/(trivia|easter|hidden|fact|behind|making)/.test(q)) return buildInsight('details', movie, details);
      if (/(music|score|soundtrack|composer|zimmer)/.test(q)) {
        const composer = (details.crew || []).find((c) => /music/i.test(c.role));
        return { title: 'About the music', html: `<p>${escapeHtml(composer ? `The original music was composed by ${composer.name}.` : 'Composer information for this title is not available in the demo dataset.')} ${movie.id === 'interstellar' ? 'Zimmer\'s score is built around a pipe organ recorded at London\'s Temple Church, giving the film its spiritual, cathedral-like sound.' : ''}</p>` };
      }
      if (/(watch|should i|good for me)/.test(q)) return buildInsight('watch', movie, details);
      return { title: 'CineVerse AI', html: `<p>Great question! This demo answers a set of common topics about ${escapeHtml(movie.title)}: whether to watch it, similar movies, family suitability, hidden details, the music and the ending. Try one of the suggested questions below the input.</p>` };
    }

    function showAiResponse(result, question = '') {
      const panel = $('#aiResponse');
      const body = $('#aiResponseBody');
      panel.hidden = false;
      $('#aiResponseTitle span').textContent = result ? result.title : 'Thinking…';
      const q = $('#aiResponseQuestion');
      q.hidden = !question;
      q.textContent = question ? `“${question}”` : '';
      body.innerHTML = '<span class="ai-thinking"><span class="ai-thinking__dots"><span></span><span></span><span></span></span>CineVerse AI is analyzing the film…</span>';
      panel.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
      setTimeout(() => {
        if (result.spoiler) {
          body.innerHTML = `<div class="spoiler-gate"><i class="bi bi-exclamation-triangle-fill"></i><p><strong>Spoiler warning.</strong> This explanation reveals major plot points, including the ending.</p><button class="btn-cv btn-cv--glass btn-cv--xs" type="button" id="revealExplanation"><i class="bi bi-eye"></i>Show Explanation</button></div>`;
          $('#revealExplanation').addEventListener('click', () => { body.innerHTML = result.html; });
        } else {
          body.innerHTML = result.html;
        }
      }, 850);
    }

    function initAiInsights() {
      const movie = detailState.movie;
      const suggestions = [`Why is ${movie.title} considered a masterpiece?`, `What movies are similar to ${movie.title}?`, 'Is this movie suitable for family viewing?', 'Explain the ending of the movie.'];
      $('#aiSuggestions').replaceChildren(...suggestions.map((s) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ai-chip'; b.dataset.question = s; b.textContent = s;
        return b;
      }));
      $$('[data-insight]').forEach((card) => card.addEventListener('click', () => {
        $$('[data-insight]').forEach((c) => c.classList.toggle('is-active', c === card));
        showAiResponse(buildInsight(card.dataset.insight, detailState.movie, detailState.details));
      }));
      $('#aiSuggestions').addEventListener('click', (e) => {
        const chip = e.target.closest('[data-question]');
        if (!chip) return;
        $('#aiQuestion').value = chip.dataset.question;
        showAiResponse(answerQuestion(chip.dataset.question, detailState.movie, detailState.details), chip.dataset.question);
      });
      $('#aiQuestionForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const q = $('#aiQuestion').value.trim();
        if (!q) { $('#aiQuestion').focus(); showToast('Type a question about the movie first.', { variant: 'info', icon: 'bi-chat-dots' }); return; }
        $$('[data-insight]').forEach((c) => c.classList.remove('is-active'));
        showAiResponse(answerQuestion(q, detailState.movie, detailState.details), q);
      });
      $('#aiResponseClose').addEventListener('click', () => { $('#aiResponse').hidden = true; $$('[data-insight]').forEach((c) => c.classList.remove('is-active')); });
    }

    /* =========================================================
       15. RATINGS (community distribution + one rating per user)
       ========================================================= */
    /** Deterministic demo distribution centred on the IMDb score (never includes the user's own rating). */
    function getBaseDistribution(movie) {
      const total = Math.round(900 + movie.popularity * 28);
      const sd = 1.35;
      const weights = Array.from({ length: 10 }, (_, i) => Math.exp(-((i + 1 - movie.imdbRating) ** 2) / (2 * sd * sd)) + 0.006);
      const sum = weights.reduce((a, b) => a + b, 0);
      return weights.map((w) => Math.round((w / sum) * total)); // index 0 = score 1
    }
    const readUserRatings = () => Store.readObject(STORAGE_KEYS.userRatings);
    function getUserRating(movieId) {
      const r = Number(readUserRatings()[movieId]);
      return Number.isInteger(r) && r >= 1 && r <= 10 ? r : 0;
    }
    function setUserRating(movieId, value) {
      const all = readUserRatings();
      if (value) all[movieId] = value; else delete all[movieId];
      Store.write(STORAGE_KEYS.userRatings, all);
    }

    function calculateCommunityRating(movie) {
      const distribution = getBaseDistribution(movie);
      const userRating = getUserRating(movie.id);
      if (userRating) distribution[userRating - 1] += 1; // counted exactly once
      const total = distribution.reduce((a, b) => a + b, 0);
      const average = distribution.reduce((acc, count, i) => acc + count * (i + 1), 0) / total;
      return { distribution, total, average, userRating };
    }

    function renderRatingSummary() {
      const movie = detailState.movie;
      const { distribution, total, average, userRating } = calculateCommunityRating(movie);
      const max = Math.max(...distribution);
      $('#communityAverage').textContent = average.toFixed(1);
      $('#statCommunity').textContent = average.toFixed(1);
      $('#statCommunityCount').textContent = `(${total.toLocaleString('en-US')})`;
      $('#communityCount').textContent = total.toLocaleString('en-US');
      $('#imdbCompare').textContent = movie.imdbRating.toFixed(1);
      const full = Math.round(average);
      $('#communityStars').innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="bi ${i < full ? 'bi-star-fill' : 'bi-star'}"></i>`).join('');
      $('#distChart').innerHTML = distribution.map((c, i) => `<span class="${userRating === i + 1 ? 'is-user' : ''}" style="height:${Math.max(4, (c / max) * 100)}%" title="${i + 1}/10: ${c.toLocaleString('en-US')} ratings"></span>`).join('');
      $('#distRows').innerHTML = distribution.map((c, i) => ({ c, score: i + 1 })).reverse().map(({ c, score }) => `
        <div class="dist-row ${userRating === score ? 'is-user' : ''}">
          <span class="dist-row__score">${score}<i class="bi bi-star-fill"></i></span>
          <span class="dist-row__bar" role="img" aria-label="${score} stars: ${((c / total) * 100).toFixed(1)} percent"><span style="width:${(c / max) * 100}%"></span></span>
          <span class="dist-row__pct">${((c / total) * 100).toFixed(1)}%</span>
        </div>`).join('');
      renderUserRatingControl();
    }

    function renderUserRatingControl() {
      const saved = getUserRating(detailState.movie.id);
      const shown = detailState.pendingRating || saved;
      $$('.star-btn', $('#userRatingStars')).forEach((b) => {
        const v = Number(b.dataset.value);
        b.classList.toggle('is-on', v <= shown);
        b.setAttribute('aria-checked', String(v === shown));
        b.tabIndex = v === (shown || 1) ? 0 : -1;
      });
      $('#userRatingValue').innerHTML = shown ? `${shown}<small> / 10</small>` : 'Not rated <small></small>';
      const submit = $('#userRatingSubmit');
      const dirty = detailState.pendingRating && detailState.pendingRating !== saved;
      submit.disabled = !dirty;
      $('span', submit).textContent = saved ? 'Update Rating' : 'Submit Rating';
      $('#userRatingRemove').hidden = !saved;
      $('#userRatingHint').textContent = dirty ? 'Press the button to save your rating.' : saved ? `You rated this ${saved}/10.` : 'Select a score from 1 to 10.';
    }

    function initRatingControl() {
      const wrap = $('#userRatingStars');
      wrap.innerHTML = Array.from({ length: 10 }, (_, i) => `<button class="star-btn" type="button" role="radio" data-value="${i + 1}" aria-label="${i + 1} out of 10"><i class="bi bi-star-fill"></i></button>`).join('');
      wrap.addEventListener('click', (e) => {
        const b = e.target.closest('.star-btn');
        if (!b) return;
        detailState.pendingRating = Number(b.dataset.value);
        renderUserRatingControl();
      });
      wrap.addEventListener('mouseover', (e) => {
        const b = e.target.closest('.star-btn');
        if (!b) return;
        const v = Number(b.dataset.value);
        $$('.star-btn', wrap).forEach((s) => s.classList.toggle('is-on', Number(s.dataset.value) <= v));
      });
      wrap.addEventListener('mouseleave', renderUserRatingControl);
      wrap.addEventListener('keydown', (e) => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
        e.preventDefault();
        const current = detailState.pendingRating || getUserRating(detailState.movie.id) || 0;
        detailState.pendingRating = clamp(current + (['ArrowRight', 'ArrowUp'].includes(e.key) ? 1 : -1), 1, 10);
        renderUserRatingControl();
        $(`.star-btn[data-value="${detailState.pendingRating}"]`, wrap).focus();
      });
      $('#userRatingSubmit').addEventListener('click', () => {
        const value = detailState.pendingRating;
        if (!value || value < 1 || value > 10) return;
        const had = getUserRating(detailState.movie.id);
        setUserRating(detailState.movie.id, value);
        detailState.pendingRating = 0;
        renderRatingSummary();
        showToast(had ? `Your rating was updated to ${value}/10.` : `You rated ${detailState.movie.title} ${value}/10.`, { title: 'Rating saved', variant: 'success', icon: 'bi-star-fill' });
      });
      $('#userRatingRemove').addEventListener('click', () => {
        setUserRating(detailState.movie.id, 0);
        detailState.pendingRating = 0;
        renderRatingSummary();
        showToast('Your rating has been removed.', { variant: 'info', icon: 'bi-star' });
      });
    }

    /* =========================================================
       16. REVIEWS (seed data + the demo user's review)
       ========================================================= */
    const REVIEW_SEED = {
      interstellar: [
        { id: 'rv-int-1', author: 'orbitalnomad', rating: 10, title: 'The most emotional sci-fi I\'ve ever seen', text: 'I expected spectacle and got a story about a father trying to keep a promise. The visuals are breathtaking, but it\'s the quiet moments, like the video messages, that stayed with me for days.', date: '2025-11-03', helpful: 412, spoiler: false },
        { id: 'rv-int-2', author: 'cinephile_ece', rating: 9, title: 'Hans Zimmer\'s organ still gives me chills', text: 'The score does half the storytelling. Watch it with good speakers or headphones; the docking sequence is pure adrenaline with almost no dialogue.', date: '2026-02-14', helpful: 287, spoiler: false },
        { id: 'rv-int-3', author: 'dr.relativity', rating: 9, title: 'Ambitious science, honest heart', text: 'As a physics teacher I love how seriously it treats time dilation and gravity. A few leaps of faith in the final act, but the ideas are explained with real care.', date: '2025-08-21', helpful: 198, spoiler: false },
        { id: 'rv-int-4', author: 'midnightreels', rating: 7, title: 'Brilliant, but the third act asks a lot', text: 'Everything inside the tesseract, with Cooper realising he was the ghost all along, is either genius or too neat depending on your mood. I admire it more than I love it.', date: '2026-06-02', helpful: 94, spoiler: true },
        { id: 'rv-int-5', author: 'kaan.watches', rating: 10, title: 'Saw it in IMAX three times', text: 'Some films are events. The scale of the wave planet and Gargantua on a giant screen is something I will never forget. Still holds up beautifully in 4K at home.', date: '2024-12-09', helpful: 156, spoiler: false },
        { id: 'rv-int-6', author: 'filmnoir_fan', rating: 6, title: 'Visually stunning, emotionally heavy-handed', text: 'The craft is undeniable, but some of the dialogue about love being a measurable force felt like the film explaining its own themes instead of trusting the audience.', date: '2026-09-18', helpful: 61, spoiler: false },
        { id: 'rv-int-7', author: 'stardust.lena', rating: 10, title: 'Dr. Mann changed everything for me', text: 'I had no idea who was hiding on that frozen planet and the betrayal hit hard. The way the mission falls apart and Cooper has to improvise the docking is unbelievable tension.', date: '2026-10-30', helpful: 133, spoiler: true },
        { id: 'rv-int-8', author: 'popcorn.protocol', rating: 8, title: 'A rewatch reveals so much more', text: 'Small details in the farmhouse scenes pay off later in ways I missed the first time. Long, yes, but every hour earns its place.', date: '2025-05-12', helpful: 77, spoiler: false }
      ]
    };
    const DEMO_USER = { name: 'Alex Morgan', handle: 'alex.morgan' };

    function getSeedReviews(movie) {
      if (REVIEW_SEED[movie.id]) return REVIEW_SEED[movie.id];
      const g = movie.genres[0].toLowerCase();
      return [
        { id: `rv-${movie.id}-1`, author: 'nightowl.cinema', rating: Math.min(10, Math.round(movie.imdbRating + 1)), title: `${movie.title} lives up to the hype`, text: `${movie.director} delivers a confident, beautifully paced ${g} film. I was hooked from the first scene to the last.`, date: '2026-08-14', helpful: 142, spoiler: false },
        { id: `rv-${movie.id}-2`, author: 'reelthoughts', rating: Math.round(movie.imdbRating), title: 'Great craft, memorable performances', text: `Strong performances across the board and a story that knows exactly what it wants to say. The ${movie.quality} presentation looks fantastic.`, date: '2026-04-02', helpful: 88, spoiler: false },
        { id: `rv-${movie.id}-3`, author: 'couchcritic', rating: Math.max(1, Math.round(movie.imdbRating - 2)), title: 'Good, but not quite for me', text: `I can see why people love it, but at ${formatRuntime(movie.duration)} a few sections dragged for me. Worth a watch for fans of the genre.`, date: '2025-12-20', helpful: 37, spoiler: false },
        { id: `rv-${movie.id}-4`, author: 'framebyframe', rating: Math.min(10, Math.round(movie.imdbRating)), title: 'Rewatchable and rich in detail', text: 'Second viewing made me appreciate the small choices in the direction and editing. Highly recommended for a movie night.', date: '2025-09-07', helpful: 51, spoiler: false }
      ];
    }
    const readUserReviews = () => Store.readObject(STORAGE_KEYS.userReviews);
    function getOwnReview(movieId) {
      const r = readUserReviews()[movieId];
      return r && typeof r === 'object' && r.title && r.text ? r : null;
    }
    function getHelpfulVotes() { return Store.read(STORAGE_KEYS.reviewVotes); }

    function getAllReviews(movie) {
      const own = getOwnReview(movie.id);
      const reviews = getSeedReviews(movie).map((r) => ({ ...r, own: false }));
      if (own) reviews.unshift({ ...own, own: true });
      return reviews;
    }

    function sortReviews(reviews, sort) {
      const list = reviews.slice();
      const sorters = {
        helpful: (a, b) => b.helpful - a.helpful,
        recent: (a, b) => b.date.localeCompare(a.date),
        highest: (a, b) => b.rating - a.rating || b.helpful - a.helpful,
        lowest: (a, b) => a.rating - b.rating || b.helpful - a.helpful
      };
      list.sort(sorters[sort] || sorters.helpful);
      const ownIndex = list.findIndex((r) => r.own);
      if (ownIndex > 0) list.unshift(list.splice(ownIndex, 1)[0]); // keep the user's review on top
      return list;
    }

    function toReviewModel(review, votes) {
      const voted = votes.includes(review.id);
      return {
        ...review,
        author: review.own ? `${DEMO_USER.name}` : review.author,
        initials: initialsOf(review.own ? DEMO_USER.name : review.author.replace(/[._]/g, ' ')),
        hue: hueOf(review.author),
        dateLabel: formatDate(review.date),
        ratingAria: `Rated ${review.rating} out of 10`,
        helpful: review.helpful + (voted ? 1 : 0),
        notOwn: !review.own,
        noSpoiler: !review.spoiler,
        spoilerHidden: review.spoiler && !detailState.revealedSpoilers.has(review.id)
      };
    }

    function renderMovieReviews() {
      const movie = detailState.movie;
      const votes = getHelpfulVotes();
      const reviews = sortReviews(getAllReviews(movie), detailState.reviewSort);
      const visible = reviews.slice(0, detailState.reviewLimit);
      const grid = $('#reviewsGrid');
      grid.replaceChildren(...visible.map((r, i) => {
        const card = bindTemplate(cloneTemplate('reviewCardTemplate'), toReviewModel(r, votes));
        card.classList.toggle('is-own', r.own);
        card.style.animationDelay = `${(i % 4) * 60}ms`;
        const helpful = $('[data-review-action="helpful"]', card);
        const voted = votes.includes(r.id);
        helpful.classList.toggle('is-voted', voted);
        helpful.disabled = r.own;
        helpful.setAttribute('aria-pressed', String(voted));
        helpful.title = r.own ? 'You can\'t vote on your own review' : voted ? 'You found this helpful' : 'Mark as helpful';
        return card;
      }));
      if (!reviews.length) grid.innerHTML = '<p class="reviews-empty">No reviews yet. Be the first to share your thoughts.</p>';

      const base = Math.round(calculateCommunityRating(movie).total * 0.075);
      const written = base + reviews.length;
      $('#writtenReviewCount').textContent = written.toLocaleString('en-US');
      $('#tabReviewCount').textContent = written > 999 ? `${(written / 1000).toFixed(1)}k` : written;
      $('#reviewsShownCount').textContent = `(${Math.min(visible.length, reviews.length)} of ${reviews.length} shown)`;
      $('#loadMoreReviews').hidden = visible.length >= reviews.length;
      const own = getOwnReview(movie.id);
      $('span', $('#writeReviewBtn')).textContent = own ? 'Edit Your Review' : 'Write a Review';
    }

    /* Review form (validation + persistence) */
    let reviewModal = null;
    const reviewForm = { rating: 0, editing: false };

    function openReviewForm() {
      const own = getOwnReview(detailState.movie.id);
      reviewForm.editing = Boolean(own);
      reviewForm.rating = own ? own.rating : getUserRating(detailState.movie.id);
      $('#reviewModalTitle').textContent = own ? 'Edit Your Review' : 'Write a Review';
      $('#reviewModalMovie').textContent = `${detailState.movie.title} (${detailState.movie.releaseYear})`;
      $('#reviewTitle').value = own ? own.title : '';
      $('#reviewContent').value = own ? own.text : '';
      $('#reviewSpoiler').checked = own ? own.spoiler : false;
      $('span', $('#reviewSubmitBtn')).textContent = own ? 'Save Changes' : 'Submit Review';
      clearReviewErrors();
      renderRatingPicker();
      updateCharCount();
      reviewModal.show();
    }

    function renderRatingPicker() {
      $$('button', $('#reviewRatingPicker')).forEach((b) => {
        const v = Number(b.dataset.value);
        b.classList.toggle('is-on', v < reviewForm.rating);
        b.classList.toggle('is-selected', v === reviewForm.rating);
        b.setAttribute('aria-checked', String(v === reviewForm.rating));
      });
      $('#reviewRating').value = reviewForm.rating || '';
    }
    function updateCharCount() { $('#reviewCharCount').textContent = `${$('#reviewContent').value.trim().length} / 2000`; }
    function setFieldError(input, errorEl, show) {
      if (input) input.classList.toggle('is-invalid', show);
      errorEl.classList.toggle('is-visible', show);
      if (input) input.setAttribute('aria-invalid', String(show));
    }
    function clearReviewErrors() {
      setFieldError($('#reviewRatingPicker'), $('#reviewRatingError'), false);
      setFieldError($('#reviewTitle'), $('#reviewTitleError'), false);
      setFieldError($('#reviewContent'), $('#reviewContentError'), false);
    }

    /** Validates (FluentValidation-style rules) and persists the demo user's review. */
    function submitReview(e) {
      e.preventDefault();
      const rating = Number(reviewForm.rating);
      const title = $('#reviewTitle').value.trim();
      const text = $('#reviewContent').value.trim();
      const errors = {
        rating: !(Number.isInteger(rating) && rating >= 1 && rating <= 10),
        title: title.length === 0,
        content: text.length < 20
      };
      setFieldError($('#reviewRatingPicker'), $('#reviewRatingError'), errors.rating);
      setFieldError($('#reviewTitle'), $('#reviewTitleError'), errors.title);
      setFieldError($('#reviewContent'), $('#reviewContentError'), errors.content);
      if (errors.content) $('#reviewContentError').lastChild.textContent = `Your review must contain at least 20 characters (currently ${text.length}).`;
      if (errors.rating || errors.title || errors.content) {
        (errors.rating ? $('#reviewRatingPicker button') : errors.title ? $('#reviewTitle') : $('#reviewContent')).focus();
        return;
      }
      const movieId = detailState.movie.id;
      const all = readUserReviews();
      const existing = all[movieId];
      all[movieId] = {
        id: existing?.id || `rv-user-${movieId}`,
        movieId, author: DEMO_USER.handle, rating, title, text,
        spoiler: $('#reviewSpoiler').checked,
        date: new Date().toISOString().slice(0, 10),
        helpful: existing?.helpful || 0
      };
      Store.write(STORAGE_KEYS.userReviews, all);
      setUserRating(movieId, rating); // one rating per user – keeps the community count consistent
      detailState.pendingRating = 0;
      reviewModal.hide();
      renderRatingSummary();
      renderMovieReviews();
      showToast(reviewForm.editing ? 'Your review has been updated.' : 'Your review has been published.', { title: 'Thank you!', variant: 'success', icon: 'bi-chat-square-heart' });
    }

    function deleteOwnReview() {
      const all = readUserReviews();
      delete all[detailState.movie.id];
      Store.write(STORAGE_KEYS.userReviews, all);
      renderMovieReviews();
      showToast('Your review has been deleted. Your star rating was kept.', { variant: 'info', icon: 'bi-trash3' });
    }

    function initReviews() {
      reviewModal = new bootstrap.Modal('#reviewModal');
      $('#reviewRatingPicker').innerHTML = Array.from({ length: 10 }, (_, i) => `<button type="button" role="radio" data-value="${i + 1}" aria-label="${i + 1} out of 10">${i + 1}</button>`).join('');
      $('#reviewRatingPicker').addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        reviewForm.rating = Number(b.dataset.value);
        renderRatingPicker();
        setFieldError($('#reviewRatingPicker'), $('#reviewRatingError'), false);
      });
      $('#reviewTitle').addEventListener('input', () => setFieldError($('#reviewTitle'), $('#reviewTitleError'), false));
      $('#reviewContent').addEventListener('input', () => { updateCharCount(); if ($('#reviewContent').value.trim().length >= 20) setFieldError($('#reviewContent'), $('#reviewContentError'), false); });
      $('#reviewForm').addEventListener('submit', submitReview);
      $('#writeReviewBtn').addEventListener('click', openReviewForm);
      $('#reviewSort').addEventListener('change', (e) => { detailState.reviewSort = e.target.value; renderMovieReviews(); });
      $('#loadMoreReviews').addEventListener('click', () => { detailState.reviewLimit += 4; renderMovieReviews(); });

      $('#reviewsGrid').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-review-action]');
        if (!btn) return;
        const card = btn.closest('[data-review-id]');
        const id = card.dataset.reviewId;
        const action = btn.dataset.reviewAction;
        if (action === 'reveal') { detailState.revealedSpoilers.add(id); $('.review-card__body', card).classList.remove('is-spoiler'); }
        if (action === 'helpful') {
          const votes = getHelpfulVotes();
          if (votes.includes(id)) { showToast('You already marked this review as helpful.', { variant: 'info', icon: 'bi-hand-thumbs-up' }); return; }
          votes.push(id);
          Store.write(STORAGE_KEYS.reviewVotes, votes);
          renderMovieReviews();
          showToast('Thanks for your feedback.', { variant: 'success', icon: 'bi-hand-thumbs-up-fill' });
        }
        if (action === 'edit') openReviewForm();
        if (action === 'delete' && window.confirm('Delete your review? This cannot be undone.')) deleteOwnReview();
      });
    }

    /* =========================================================
       17. RELATED & DIRECTOR MOVIES (MovieCardPartial)
       ========================================================= */
    function toCardModel(movie) {
      return {
        ...movie,
        posterAlt: `${movie.title} (${movie.releaseYear}) movie poster`,
        detailUrl: getDetailUrl(movie.id),
        watchUrl: `${getDetailUrl(movie.id)}&play=true`,
        detailLabel: `View details for ${movie.title}`,
        moreInfoLabel: `More info about ${movie.title}`,
        playLabel: `Watch ${movie.title}`,
        favoriteLabel: `Add ${movie.title} to favorites`,
        listLabel: `Add ${movie.title} to My List`,
        primaryGenre: movie.genres[0],
        ratingLabel: movie.imdbRating.toFixed(1),
        ratingAria: `IMDb rating ${movie.imdbRating.toFixed(1)} out of 10`,
        durationLabel: formatRuntime(movie.duration),
        qualityShort: movie.quality === '4K UHD' ? '4K' : movie.quality,
        hideTrending: !movie.isTrending
      };
    }
    const createMovieCard = (movie) => bindTemplate(cloneTemplate('movieCardTemplate'), toCardModel(movie));

    function renderRelatedMovies(movie) {
      const related = getSimilarMovies(movie, 12);
      $('#relatedTrack').replaceChildren(...related.map(createMovieCard));
      $('#more-like-this').hidden = !related.length;
    }

    function renderDirectorMovies(movie, details) {
      const films = ALL_MOVIES.filter((m) => m.id !== movie.id && m.director === movie.director)
        .sort((a, b) => b.releaseYear - a.releaseYear);
      const section = $('#director-movies');
      section.hidden = !films.length;
      if (!films.length) return;
      $('#directorName').textContent = movie.director;
      const director = (details.crew || []).find((c) => /^Director/.test(c.role) && c.profile);
      const avatar = $('#directorAvatar');
      avatar.textContent = initialsOf(movie.director);
      if (director) { const img = document.createElement('img'); img.src = profile(director.profile); img.alt = ''; img.loading = 'lazy'; avatar.appendChild(img); }
      $('#directorTrack').replaceChildren(...films.map(createMovieCard));
    }

    /* =========================================================
       18. TABS, FLOATING BAR, SHARE, CAROUSELS
       ========================================================= */
    function initDetailTabs() {
      const tabs = $$('.detail-tab');
      const setActive = (key) => tabs.forEach((t) => {
        const on = t.dataset.tab === key;
        t.classList.toggle('is-active', on);
        if (on) {
          t.setAttribute('aria-current', 'true');
          // Scroll only the tab strip horizontally (scrollIntoView on a sticky element would move the page)
          const list = t.closest('.detail-tabs__list');
          const left = t.offsetLeft - 16, right = t.offsetLeft + t.offsetWidth + 16;
          if (left < list.scrollLeft) list.scrollTo({ left, behavior: 'smooth' });
          else if (right > list.scrollLeft + list.clientWidth) list.scrollTo({ left: right - list.clientWidth, behavior: 'smooth' });
        }
        else t.removeAttribute('aria-current');
      });
      tabs.forEach((t) => t.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById(t.getAttribute('href').slice(1));
        if (!target) return;
        setActive(t.dataset.tab);
        target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }));
      const sections = $$('[data-tab-section]');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.dataset.tabSection); });
      }, { rootMargin: '-35% 0px -60% 0px' });
      sections.forEach((s) => io.observe(s));
    }

    function initFloatingBar() {
      const bar = $('#floatingBar');
      const hero = $('#detail-hero');
      const io = new IntersectionObserver(([entry]) => {
        const show = !entry.isIntersecting && !$('#movieDetailContent').hidden;
        bar.classList.toggle('is-visible', show);
        bar.setAttribute('aria-hidden', String(!show));
        $$('button', bar).forEach((b) => (b.tabIndex = show ? 0 : -1));
        document.body.classList.toggle('has-floating-bar', show);
      }, { threshold: 0, rootMargin: '-120px 0px 0px 0px' });
      io.observe(hero);
    }

    async function shareMovie() {
      const movie = detailState.movie;
      const url = new URL(getDetailUrl(movie.id), window.location.href).href;
      const data = { title: `${movie.title} on CineVerse`, text: `Watch ${movie.title} (${movie.releaseYear}) on CineVerse`, url };
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        try { await navigator.share(data); return; } catch (err) { if (err && err.name === 'AbortError') return; }
      }
      try {
        await navigator.clipboard.writeText(url);
        showToast('Movie link copied to clipboard.', { variant: 'success', icon: 'bi-link-45deg' });
      } catch (err) {
        $('#shareUrl').value = url;
        const modal = bootstrap.Modal.getOrCreateInstance('#shareModal');
        $('#shareModal').addEventListener('shown.bs.modal', () => $('#shareUrl').select(), { once: true });
        modal.show();
      }
    }

    function initContentRows() {
      $$('.content-row__track').forEach((track) => {
        const row = track.closest('.content-row');
        const prev = $(`[data-row-prev="${track.id}"]`);
        const next = $(`[data-row-next="${track.id}"]`);
        const update = () => {
          const max = track.scrollWidth - track.clientWidth - 4;
          if (prev) prev.disabled = track.scrollLeft <= 4;
          if (next) next.disabled = track.scrollLeft >= max;
          row.classList.toggle('can-prev', track.scrollLeft > 4);
          row.classList.toggle('can-next', track.scrollLeft < max);
        };
        prev?.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * 0.85, behavior: 'smooth' }));
        next?.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * 0.85, behavior: 'smooth' }));
        track.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
      });
    }

    function initPageActions() {
      document.addEventListener('click', (e) => {
        const action = e.target.closest('[data-action]');
        if (!action) return;
        switch (action.dataset.action) {
          case 'watch': {
            const entry = getWatchEntry(detailState.movie.id);
            openMoviePlayer({ startOver: Boolean(entry && entry.completed) });
            break;
          }
          case 'start-over': openMoviePlayer({ startOver: true }); break;
          case 'trailer': openMovieTrailer(); break;
          case 'share': shareMovie(); break;
          default: break;
        }
      });
      $('#storylineToggle').addEventListener('click', () => {
        const story = $('#storyline');
        const expanded = story.classList.toggle('is-expanded');
        $('#storylineToggle').setAttribute('aria-expanded', String(expanded));
        $('#storylineToggle span').textContent = expanded ? 'Show Less' : 'Read More';
      });
    }

    /* =========================================================
       19. SHARED NAVBAR / SEARCH / FOOTER (same behavior as index.html)
       ========================================================= */
    function initNavbar() {
      const navbar = $('#site-navbar');
      const collapseEl = $('#primaryNav');
      const update = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
      update();
      window.addEventListener('scroll', update, { passive: true });
      collapseEl.addEventListener('show.bs.collapse', () => navbar.classList.add('menu-open'));
      collapseEl.addEventListener('hidden.bs.collapse', () => navbar.classList.remove('menu-open'));
      $('#notifToggle').addEventListener('shown.bs.dropdown', () => $('#notifDot').classList.add('is-hidden'));
      $('#markAllRead').addEventListener('click', () => { $('#notifDot').classList.add('is-hidden'); showToast('Notifications marked as read.', { title: 'All caught up', variant: 'info', icon: 'bi-bell' }); });
      $('[data-action="sign-out"]').addEventListener('click', () => showToast('See you at the movies, Alex!', { title: 'Signed out', variant: 'info', icon: 'bi-box-arrow-right' }));
    }

    function initNavSearch() {
      const wrap = $('#navSearch'), toggle = $('#searchToggle'), input = $('#searchInput'), results = $('#searchResults');
      const open = () => { wrap.classList.add('is-open'); toggle.setAttribute('aria-expanded', 'true'); input.tabIndex = 0; setTimeout(() => input.focus(), 120); };
      const close = () => { wrap.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); input.tabIndex = -1; input.value = ''; results.classList.remove('is-visible'); };
      toggle.addEventListener('click', () => (wrap.classList.contains('is-open') ? (input.value ? input.focus() : close()) : open()));
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.classList.remove('is-visible'); return; }
        const matches = ALL_MOVIES.filter((m) => [m.title, m.originalTitle, m.director, m.genres.join(' '), m.releaseYear].join(' ').toLowerCase().includes(q))
          .sort((a, b) => b.popularity - a.popularity).slice(0, 6);
        results.innerHTML = matches.length ? matches.map((m) => `
          <a class="search-result" href="${getDetailUrl(m.id)}" role="option"><img src="${m.posterUrl.replace('/w500/', '/w185/')}" alt="" loading="lazy">
          <span><span class="search-result__title d-block">${escapeHtml(m.title)}</span><span class="search-result__meta">${m.releaseYear} · ${escapeHtml(m.genres[0])} · ★ ${m.imdbRating}</span></span></a>`).join('')
          : `<div class="search-empty"><i class="bi bi-search d-block fs-4 mb-2"></i>No results for “${escapeHtml(input.value)}”</div>`;
        results.classList.add('is-visible');
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { close(); toggle.focus(); }
        if (e.key === 'Enter') { e.preventDefault(); window.location.href = `movies.html?q=${encodeURIComponent(input.value.trim())}`; }
      });
      document.addEventListener('click', (e) => { if (!wrap.contains(e.target) && wrap.classList.contains('is-open')) close(); });
    }

    function initBackToTop() {
      const btn = $('#backToTop');
      const update = () => btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
      window.addEventListener('scroll', update, { passive: true });
      btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
      update();
    }

    function initImageFallbacks() {
      document.addEventListener('error', (e) => {
        const img = e.target;
        if (img.tagName !== 'IMG' || !img.getAttribute('src')) return;
        if (img.closest('.cast-card__portrait, .crew-card__avatar, .director-avatar')) { img.remove(); return; } // initials remain
        const holder = img.closest('.poster-card__media, .detail-poster, .media-card__thumb, .gallery-item, .detail-hero__media, .player__poster');
        if (holder) holder.classList.add('img-fallback'); else img.style.visibility = 'hidden';
      }, true);
    }

    function initFooter() {
      $('#copyrightYear').textContent = new Date().getFullYear();
      $('#languageSelect').addEventListener('change', (e) => showToast(`Display language set to ${e.target.options[e.target.selectedIndex].text}.`, { title: 'Language updated', variant: 'info', icon: 'bi-globe2' }));
      $$('.app-badge').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); showToast('The CineVerse app launches in 2027.', { title: 'Coming soon', variant: 'info', icon: 'bi-phone' }); }));
    }

    /* =========================================================
       20. INIT
       ========================================================= */
    function initializeMovieDetail() {
      const params = new URLSearchParams(window.location.search);
      const id = (params.get('id') || params.get('slug') || DEFAULT_MOVIE_ID).trim();
      const movie = getMovieById(id);
      if (!movie) { renderNotFound(id); return false; }

      const details = getMovieDetails(movie);
      detailState.movie = movie;
      detailState.details = details;
      $('#movieDetailContent').dataset.movieId = movie.id;

      renderMovieHero(movie, details);
      renderMovieStatistics(movie, details);
      renderMovieOverview(movie, details);
      renderMovieCast(movie, details);
      renderMovieCrew(movie, details);
      renderMovieAwards(movie, details);
      renderMovieGallery(movie, details);
      renderRatingSummary();
      renderMovieReviews();
      renderRelatedMovies(movie);
      renderDirectorMovies(movie, details);

      // Floating bar
      $('#floatingPoster').src = movie.posterUrl.replace('/w500/', '/w185/');
      $('#floatingPoster').alt = '';
      $('#floatingTitle').textContent = movie.title;
      $('#floatingRating').textContent = movie.imdbRating.toFixed(1);
      $('#floatingYear').textContent = `${movie.releaseYear} · ${formatRuntime(movie.duration)}`;
      $('#floatingListBtn').dataset.movieId = movie.id;

      renderWatchState();
      return true;
    }

    document.addEventListener('DOMContentLoaded', () => {
      initImageFallbacks();
      initNavbar();
      initNavSearch();
      initLibrary();
      initFooter();
      initBackToTop();
      if (!initializeMovieDetail()) return;

      syncLibraryButtons();
      initPageActions();
      initRatingControl();
      renderRatingSummary();
      initReviews();
      initAiInsights();
      initTrailerModal();
      initLightbox();
      initContentRows();
      initDetailTabs();
      initFloatingBar();
      initializeVideoPlayer();

      // Deep link from cards / movies.html: movie-detail.html?id=…&play=true
      if (new URLSearchParams(window.location.search).get('play') === 'true') setTimeout(() => openMoviePlayer(), 400);
    });
