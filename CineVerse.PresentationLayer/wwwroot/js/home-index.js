
'use strict';

/* =========================================================
   01. SAMPLE DATA (replace with API / Razor model later)
   ========================================================= */
const TMDB = {
    poster: (p) => `https://image.tmdb.org/t/p/w500/${p}.jpg`,
    thumb: (p) => `https://image.tmdb.org/t/p/w185/${p}.jpg`,
    backdrop: (p) => `https://image.tmdb.org/t/p/w1280/${p}.jpg`
};

const CATALOG = {
    'interstellar': { title: 'Interstellar', type: 'movie', year: 2014, rating: 8.7, runtime: 169, age: 'PG-13', genres: ['Sci-Fi', 'Adventure', 'Drama'], poster: 'gEU2QniE6E77NI6lCU6MxlNBvIx', backdrop: 'xJHokMbljvjADYdit5fK5VQsXEG', director: 'Christopher Nolan', tags: ['sci-fi', 'space', 'mind-bending', 'emotional', 'epic'], desc: 'A team of explorers travels through a wormhole in space in an attempt to ensure humanity\'s survival.' },
    'dune-part-two': { title: 'Dune: Part Two', type: 'movie', year: 2024, rating: 8.5, runtime: 166, age: 'PG-13', genres: ['Sci-Fi', 'Adventure'], poster: '1pdfLvkbY9ohJlCjQH2CZjjYVvJ', backdrop: 'xOMo8BRK7PfcJv9JCnx7s5hj0PX', director: 'Denis Villeneuve', tags: ['sci-fi', 'epic', 'action', 'tonight'], desc: 'Paul Atreides unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family.' },
    'the-last-of-us': { title: 'The Last of Us', type: 'series', year: 2023, rating: 8.7, seasons: 2, age: 'TV-MA', genres: ['Drama', 'Action', 'Horror'], poster: 'uKvVjHNqB5VmOrdxqAt2F7J78ED', backdrop: 'uDgy6hyPd82kOHh6I95FLtLnj6p', director: 'Craig Mazin, Neil Druckmann', tags: ['drama', 'emotional', 'horror', 'survival'], desc: 'Joel and Ellie, a pair connected through the harshness of the world they live in, must survive ruthless circumstances on a trek across post-pandemic America.' },
    'the-dark-knight': { title: 'The Dark Knight', type: 'movie', year: 2008, rating: 9.0, runtime: 152, age: 'PG-13', genres: ['Action', 'Crime', 'Drama'], poster: 'qJ2tW6WMUDux911r6m7haRef0WH', backdrop: 'nMKdUUepR0i5zn0y1T4CsSB5chy', director: 'Christopher Nolan', tags: ['action', 'thriller', 'psychological', 'tonight', 'classic'], desc: 'Batman faces the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy.' },
    'oppenheimer': { title: 'Oppenheimer', type: 'movie', year: 2023, rating: 8.3, runtime: 180, age: 'R', genres: ['Biography', 'Drama', 'History'], poster: '8Gxv8gSFCU0XGDykEGv7zR1n2ua', backdrop: 'fm6KqXpk3M2HVveHwCrBSSBaO0V', director: 'Christopher Nolan', tags: ['drama', 'history', 'epic'], desc: 'The story of J. Robert Oppenheimer and his role in the development of the atomic bomb.' },
    'the-batman': { title: 'The Batman', type: 'movie', year: 2022, rating: 7.8, runtime: 176, age: 'PG-13', genres: ['Crime', 'Mystery', 'Thriller'], poster: '74xTEgt7R36Fpooo50r9T25onhq', backdrop: 'b0PlSFdDwbyK0cf5RxwDpaOJQvQ', director: 'Matt Reeves', tags: ['thriller', 'mystery', 'dark', 'action'], desc: 'In his second year of fighting crime, Batman uncovers corruption in Gotham City while pursuing the Riddler.' },
    'joker': { title: 'Joker', type: 'movie', year: 2019, rating: 8.4, runtime: 122, age: 'R', genres: ['Crime', 'Drama', 'Thriller'], poster: 'udDclJoHjfjb8Ekgsd4FDteOkCU', backdrop: 'n6bUvigpRFqSwmPp1m2YADdbRBc', director: 'Todd Phillips', tags: ['psychological', 'thriller', 'dark', 'drama'], desc: 'A failed comedian descends into madness and becomes a symbol of chaos in Gotham City.' },
    'inception': { title: 'Inception', type: 'movie', year: 2010, rating: 8.8, runtime: 148, age: 'PG-13', genres: ['Sci-Fi', 'Action', 'Thriller'], poster: 'ljsZTbVsrQSqZgWeep2B1QiDKuh', backdrop: 's3TBrRGB1iav7gFOCNx3H31MoES', director: 'Christopher Nolan', tags: ['sci-fi', 'mind-bending', 'psychological', 'thriller', 'tonight'], desc: 'A thief who steals secrets through dream-sharing technology is given the task of planting an idea in a CEO\'s mind.' },
    'gladiator-ii': { title: 'Gladiator II', type: 'movie', year: 2024, rating: 6.6, runtime: 148, age: 'R', genres: ['Action', 'Adventure', 'Drama'], poster: '2cxhvwyEwRlysAmRH4iodkvo0z5', backdrop: 'euYIwmwkmz95mnXvufEmbL6ovhZ', director: 'Ridley Scott', tags: ['action', 'epic', 'history'], desc: 'Lucius is forced to enter the Colosseum and must look to his past to find the strength to return glory to Rome.' },
    'breaking-bad': { title: 'Breaking Bad', type: 'series', year: 2008, rating: 9.5, seasons: 5, age: 'TV-MA', genres: ['Crime', 'Drama', 'Thriller'], poster: 'ggFHVNu6YYI5L9pCfOacjizRGt', backdrop: 'tsRy63Mu5cu8etL1X7ZLyf7UP1M', director: 'Vince Gilligan', tags: ['crime', 'psychological', 'thriller', 'drama', 'classic'], desc: 'A chemistry teacher diagnosed with cancer turns to manufacturing methamphetamine to secure his family\'s future.' },
    'game-of-thrones': { title: 'Game of Thrones', type: 'series', year: 2011, rating: 9.2, seasons: 8, age: 'TV-MA', genres: ['Fantasy', 'Drama', 'Adventure'], poster: '1XS1oqL89opfnbLl8WnZY1O1uJx', backdrop: 'suopoADq0k8YZr4dQXcU6pToj6s', director: 'David Benioff, D. B. Weiss', tags: ['fantasy', 'epic', 'drama'], desc: 'Nine noble families fight for control over the lands of Westeros while an ancient enemy returns.' },
    'stranger-things': { title: 'Stranger Things', type: 'series', year: 2016, rating: 8.7, seasons: 5, age: 'TV-14', genres: ['Sci-Fi', 'Horror', 'Mystery'], poster: '49WJfeN0moxb9IPfGn8AIqMGskD', backdrop: '56v2KjBlU4XaOv9rVYEQypROD7P', director: 'The Duffer Brothers', tags: ['sci-fi', 'horror', 'mystery', 'fun'], desc: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments and terrifying supernatural forces.' },
    'dark': { title: 'Dark', type: 'series', year: 2017, rating: 8.7, seasons: 3, age: 'TV-MA', genres: ['Sci-Fi', 'Mystery', 'Thriller'], poster: 'apbrbWs8M9lyOpJYU5WXrpFbk1Z', backdrop: 'apbrbWs8M9lyOpJYU5WXrpFbk1Z', director: 'Baran bo Odar, Jantje Friese', tags: ['sci-fi', 'mind-bending', 'psychological', 'mystery', 'hidden-gem'], desc: 'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery spanning generations.' },
    'peaky-blinders': { title: 'Peaky Blinders', type: 'series', year: 2013, rating: 8.8, seasons: 6, age: 'TV-MA', genres: ['Crime', 'Drama'], poster: 'vUUqzWa2LnHIVqkaKVlVGkVcZIW', backdrop: 'vUUqzWa2LnHIVqkaKVlVGkVcZIW', director: 'Steven Knight', tags: ['crime', 'drama', 'period'], desc: 'A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps.' },
    'the-walking-dead': { title: 'The Walking Dead', type: 'series', year: 2010, rating: 8.1, seasons: 11, age: 'TV-MA', genres: ['Horror', 'Drama'], poster: 'xf9wuDcqlUPWABZNeDKPbZUjWx0', backdrop: 'xf9wuDcqlUPWABZNeDKPbZUjWx0', director: 'Frank Darabont', tags: ['horror', 'survival', 'drama'], desc: 'Sheriff Deputy Rick Grimes wakes up from a coma to learn the world is in ruins and must lead a group of survivors.' },
    'shogun': { title: 'Shōgun', type: 'series', year: 2024, rating: 8.6, seasons: 1, age: 'TV-MA', genres: ['Drama', 'History', 'War'], poster: '7O4iVfOMQmdCSxhOg1WnzG1AgYT', backdrop: '7O4iVfOMQmdCSxhOg1WnzG1AgYT', director: 'Rachel Kondo, Justin Marks', tags: ['drama', 'history', 'epic'], desc: 'In feudal Japan, Lord Yoshii Toranaga fights for his life as his enemies on the Council of Regents unite against him.' },
    'arcane': { title: 'Arcane', type: 'series', year: 2021, rating: 9.0, seasons: 2, age: 'TV-14', genres: ['Animation', 'Action', 'Fantasy'], poster: 'fqldf2t8ztc9aiwn3k6mlX3tvRT', backdrop: 'fqldf2t8ztc9aiwn3k6mlX3tvRT', director: 'Christian Linke, Alex Yee', tags: ['animation', 'fantasy', 'action', 'emotional'], desc: 'Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war.' },
    'deadpool-wolverine': { title: 'Deadpool & Wolverine', type: 'movie', year: 2024, rating: 7.6, runtime: 128, age: 'R', genres: ['Action', 'Comedy'], poster: '8cdWjvZQUExUUTzyp4t6EDMubfO', backdrop: '8cdWjvZQUExUUTzyp4t6EDMubfO', director: 'Shawn Levy', tags: ['comedy', 'action', 'fun', 'tonight'], desc: 'A listless Wade Wilson is pulled back into action and teams up with a reluctant Wolverine to save his universe.' },
    'inside-out-2': { title: 'Inside Out 2', type: 'movie', year: 2024, rating: 7.6, runtime: 96, age: 'PG', genres: ['Animation', 'Family', 'Comedy'], poster: 'vpnVM9B6NMmQpWeZvzLvDESb2QY', backdrop: 'vpnVM9B6NMmQpWeZvzLvDESb2QY', director: 'Kelsey Mann', tags: ['comedy', 'feel-good', 'animation', 'fun', 'short'], desc: 'Teenager Riley\'s mind headquarters is undergoing a sudden demolition to make room for something unexpected: new Emotions.' },
    'the-boys': { title: 'The Boys', type: 'series', year: 2019, rating: 8.7, seasons: 4, age: 'TV-MA', genres: ['Action', 'Comedy', 'Sci-Fi'], poster: '2zmTngn1tYC1AvfnrFLhxeD82hz', backdrop: '2zmTngn1tYC1AvfnrFLhxeD82hz', director: 'Eric Kripke', tags: ['action', 'comedy', 'dark'], desc: 'A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.' },
    'spider-verse': { title: 'Spider-Man: Across the Spider-Verse', type: 'movie', year: 2023, rating: 8.5, runtime: 140, age: 'PG', genres: ['Animation', 'Action', 'Adventure'], poster: '8Vt6mWEReuy4Of61Lnj5Xj704m8', backdrop: '4HodYYKEIsGOdinkGi2Ucz6X9i0', director: 'Joaquim Dos Santos, Kemp Powers, Justin K. Thompson', tags: ['animation', 'action', 'feel-good', 'fun', 'tonight'], desc: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.' },
    'wednesday': { title: 'Wednesday', type: 'series', year: 2022, rating: 8.1, seasons: 2, age: 'TV-14', genres: ['Comedy', 'Mystery', 'Fantasy'], poster: '9PFonBhy4cQy7Jz20NpMygczOkv', backdrop: '9PFonBhy4cQy7Jz20NpMygczOkv', director: 'Alfred Gough, Miles Millar', tags: ['comedy', 'mystery', 'fun'], desc: 'Wednesday Addams attempts to master her emerging psychic ability and solve a murder mystery at Nevermore Academy.' },
    'furiosa': { title: 'Furiosa: A Mad Max Saga', type: 'movie', year: 2024, rating: 7.5, runtime: 148, age: 'R', genres: ['Action', 'Adventure', 'Sci-Fi'], poster: 'iADOJ8Zymht2JPMoy3R7xceZprc', backdrop: 'iADOJ8Zymht2JPMoy3R7xceZprc', director: 'George Miller', tags: ['action', 'sci-fi', 'epic'], desc: 'Snatched from the Green Place of Many Mothers, young Furiosa falls into the hands of a great Biker Horde led by the Warlord Dementus.' },
    'parasite': { title: 'Parasite', type: 'movie', year: 2019, rating: 8.5, runtime: 132, age: 'R', genres: ['Thriller', 'Drama', 'Comedy'], poster: '7IiTTgloJzvGI1TAYymCfbfl3vT', backdrop: '7IiTTgloJzvGI1TAYymCfbfl3vT', director: 'Bong Joon Ho', tags: ['psychological', 'thriller', 'hidden-gem', 'dark'], desc: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.' },
    // AI-only sample titles (not shown in rows)
    'toy-story': { title: 'Toy Story', type: 'movie', year: 1995, rating: 8.3, runtime: 81, age: 'G', genres: ['Animation', 'Comedy', 'Family'], poster: 'uXDfjJbdP4ijW5hWSBrPrlKpxab', backdrop: 'uXDfjJbdP4ijW5hWSBrPrlKpxab', director: 'John Lasseter', tags: ['comedy', 'feel-good', 'animation', 'short', 'classic'], desc: 'A cowboy doll is profoundly threatened and jealous when a new spaceman action figure supplants him as top toy.' },
    'barbie': { title: 'Barbie', type: 'movie', year: 2023, rating: 6.8, runtime: 114, age: 'PG-13', genres: ['Comedy', 'Adventure', 'Fantasy'], poster: 'iuFNMS8U5cb6xfzi51Dbkovj7vM', backdrop: 'iuFNMS8U5cb6xfzi51Dbkovj7vM', director: 'Greta Gerwig', tags: ['comedy', 'feel-good', 'fun'], desc: 'Barbie and Ken are having the time of their lives in Barbie Land — until they get a chance to go to the real world.' },
    'shutter-island': { title: 'Shutter Island', type: 'movie', year: 2010, rating: 8.2, runtime: 138, age: 'R', genres: ['Mystery', 'Thriller'], poster: '4GDy0PHYX3VRXUtwK5ysFbg3kEx', backdrop: '4GDy0PHYX3VRXUtwK5ysFbg3kEx', director: 'Martin Scorsese', tags: ['psychological', 'thriller', 'mind-bending', 'mystery'], desc: 'A U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.' }
};

const STORAGE_KEYS = { favorites: 'cineverse.favorites', watchlist: 'cineverse.watchlist' };

/* =========================================================
   02. UTILITIES
   ========================================================= */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatRuntime(mins) {
    if (!mins) return '';
    const h = Math.floor(mins / 60), m = mins % 60;
    return h ? `${h}h ${m}m` : `${m}m`;
}

function getDetailUrl(id) {
    const item = CATALOG[id];
    const typeParam = item && item.type === 'series' ? '&type=series' : '';
    return `movie-detail.html?id=${encodeURIComponent(id)}${typeParam}`;
}

function getDurationLabel(item) {
    return item.type === 'series' ? `${item.seasons} Season${item.seasons > 1 ? 's' : ''}` : formatRuntime(item.runtime);
}

/* =========================================================
   03. STORAGE (favorites & watchlist persistence)
   ========================================================= */
const Store = {
    read(key) {
        try { return JSON.parse(localStorage.getItem(key)) || []; }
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
        return idx === -1; // true when added
    }
};

/* =========================================================
   04. TOAST NOTIFICATIONS
   ========================================================= */
function showToast(title, message = '', variant = 'accent', icon = 'bi-check2') {
    const stack = $('#toastStack');
    const toast = document.createElement('div');
    toast.className = `cv-toast cv-toast--${variant}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
        <span class="cv-toast__icon"><i class="bi ${icon}"></i></span>
        <div class="cv-toast__msg"><strong>${escapeHtml(title)}</strong>${message ? `<span>${escapeHtml(message)}</span>` : ''}</div>
        <button class="cv-toast__close" type="button" aria-label="Dismiss"><i class="bi bi-x-lg"></i></button>`;
    stack.appendChild(toast);
    document.body.classList.add('has-toast');

    const remove = () => {
        if (!toast.isConnected) return;
        toast.classList.add('is-leaving');
        setTimeout(() => {
            toast.remove();
            if (!stack.children.length) document.body.classList.remove('has-toast');
        }, 340);
    };
    toast.querySelector('.cv-toast__close').addEventListener('click', remove);
    setTimeout(remove, 3400);
    while (stack.children.length > 3) stack.firstElementChild.remove();
}

/* =========================================================
   05. NAVBAR (scroll state, mobile menu, active link)
   ========================================================= */
function initNavbar() {

    const navbar = document.getElementById('site-navbar');

    const collapseEl = document.getElementById('primaryNav');

    // Navbar scroll effect
    if (navbar) {

        const updateNavbar = () => {
            navbar.classList.toggle(
                'is-scrolled',
                window.scrollY > 40
            );
        };

        updateNavbar();

        window.addEventListener(
            'scroll',
            updateNavbar,
            { passive: true }
        );
    }

    // Mobile navigation
    if (collapseEl) {

        collapseEl.addEventListener(
            'show.bs.collapse',
            () => {
                navbar?.classList.add('menu-open');
            }
        );

        collapseEl.addEventListener(
            'hidden.bs.collapse',
            () => {
                navbar?.classList.remove('menu-open');
            }
        );

        // Close mobile menu after navigation
        document.querySelectorAll(
            '.cv-nav-links .nav-link'
        ).forEach(link => {

            link.addEventListener('click', () => {

                if (
                    collapseEl.classList.contains('show') &&
                    window.bootstrap?.Collapse
                ) {
                    bootstrap.Collapse
                        .getOrCreateInstance(collapseEl)
                        .hide();
                }

            });

        });

    }

}

/* =========================================================
   06. EXPANDABLE SEARCH
   ========================================================= */
function initSearch() {
    const wrap = $('#navSearch');
    const toggle = $('#searchToggle');
    const input = $('#searchInput');
    const results = $('#searchResults');

    const open = () => {
        wrap.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        input.tabIndex = 0;
        setTimeout(() => input.focus(), 120);
    };
    const close = () => {
        wrap.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        input.tabIndex = -1;
        input.value = '';
        results.classList.remove('is-visible');
    };

    toggle.addEventListener('click', () => (wrap.classList.contains('is-open') ? (input.value ? input.focus() : close()) : open()));

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (q.length < 2) { results.classList.remove('is-visible'); return; }
        const matches = Object.entries(CATALOG)
            .filter(([, m]) => m.title.toLowerCase().includes(q) || m.genres.join(' ').toLowerCase().includes(q) || (m.director || '').toLowerCase().includes(q))
            .slice(0, 6);
        results.innerHTML = matches.length
            ? matches.map(([id, m]) => `
              <a class="search-result" href="${getDetailUrl(id)}" role="option">
                <img src="${TMDB.thumb(m.poster)}" alt="" loading="lazy">
                <span><span class="search-result__title d-block">${escapeHtml(m.title)}</span>
                <span class="search-result__meta">${m.year} · ${m.type === 'series' ? 'Series' : 'Movie'} · ★ ${m.rating}</span></span>
              </a>`).join('')
            : `<div class="search-empty"><i class="bi bi-search d-block fs-4 mb-2"></i>No results for “${escapeHtml(input.value)}”</div>`;
        results.classList.add('is-visible');
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { close(); toggle.focus(); }
        if (e.key === 'Enter') {
            e.preventDefault();
            const first = results.querySelector('.search-result');
            if (first) window.location.href = first.href;
        }
    });

    document.addEventListener('click', (e) => { if (!wrap.contains(e.target) && wrap.classList.contains('is-open')) close(); });
}

/* =========================================================
   07. HERO SLIDER
   ========================================================= */

function initHeroSlider() {
    const hero = document.getElementById('hero');

    if (!hero) return;

    const slides = Array.from(
        hero.querySelectorAll('.hero-slide')
    );

    if (slides.length === 0) return;

    const indicatorsWrap = document.getElementById('heroIndicators');
    const currentElement = document.getElementById('heroCurrent');
    const totalElement = document.getElementById('heroTotal');
    const prevButton = document.getElementById('heroPrev');
    const nextButton = document.getElementById('heroNext');

    const DURATION = 7000;

    let current = 0;
    let timer = null;
    let isPaused = false;

    // Slider toplamı
    if (totalElement) {
        totalElement.textContent = String(slides.length).padStart(2, '0');
    }

    // Gösterge butonlarını oluştur
    if (indicatorsWrap) {
        indicatorsWrap.innerHTML = '';

        slides.forEach((slide, index) => {
            const button = document.createElement('button');

            button.type = 'button';
            button.className = 'hero-indicator';
            button.setAttribute('role', 'tab');

            const title =
                slide.querySelector('.hero-title')?.textContent.trim() || '';

            const label = hero.dataset.slideLabel || 'Show slide';

            button.setAttribute(
                'aria-label',
                `${label} ${index + 1}: ${title}`
            );

            button.innerHTML =
                '<span class="hero-indicator__fill"></span>';

            button.addEventListener('click', () => {
                isPaused = false;
                goTo(index);
            });

            indicatorsWrap.appendChild(button);
        });
    }

    const indicators = indicatorsWrap
        ? Array.from(indicatorsWrap.querySelectorAll('.hero-indicator'))
        : [];

    // Slayt değiştirme
    function goTo(index) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            const active = i === current;

            slide.classList.toggle('is-active', active);
            slide.setAttribute('aria-hidden', String(!active));

            slide.querySelectorAll('a, button').forEach(element => {
                element.tabIndex = active ? 0 : -1;
            });
        });

        indicators.forEach((button, i) => {
            const active = i === current;

            button.classList.toggle('is-active', active);
            button.setAttribute('aria-selected', String(active));
        });

        if (indicators[current]) {
            void indicators[current].offsetWidth;
            indicators[current].classList.add('is-active');
        }

        if (currentElement) {
            currentElement.textContent =
                String(current + 1).padStart(2, '0');
        }

        restartTimer();
    }

    // Otomatik geçiş zamanlayıcısı
    function restartTimer() {
        clearTimeout(timer);

        if (slides.length < 2 || isPaused) return;

        timer = setTimeout(() => {
            goTo(current + 1);
        }, DURATION);
    }

    function pauseSlider() {
        isPaused = true;
        clearTimeout(timer);
    }

    function resumeSlider() {
        if (!isPaused) return;

        isPaused = false;
        restartTimer();
    }

    // Önceki / Sonraki
    prevButton?.addEventListener('click', () => {
        goTo(current - 1);
    });

    nextButton?.addEventListener('click', () => {
        goTo(current + 1);
    });

    // Mouse etkileşimi
    hero.addEventListener('mouseenter', pauseSlider);
    hero.addEventListener('mouseleave', resumeSlider);

    // Klavye odağı
    hero.addEventListener('focusin', pauseSlider);

    hero.addEventListener('focusout', event => {
        if (!hero.contains(event.relatedTarget)) {
            resumeSlider();
        }
    });

    // Sekme görünürlüğü
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            pauseSlider();
        } else {
            resumeSlider();
        }
    });

    // Klavye ile geçiş
    hero.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft') {
            goTo(current - 1);
        }

        if (event.key === 'ArrowRight') {
            goTo(current + 1);
        }
    });

    // Mobil kaydırma
    let startX = 0;
    let startY = 0;

    hero.addEventListener('touchstart', event => {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
    }, { passive: true });

    hero.addEventListener('touchend', event => {
        const dx = event.changedTouches[0].clientX - startX;
        const dy = event.changedTouches[0].clientY - startY;

        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            goTo(current + (dx < 0 ? 1 : -1));
        }
    }, { passive: true });

    // İlk slaytı başlat
    goTo(0);
}


/* =========================================================
   08. HORIZONTAL CAROUSEL ROWS
   ========================================================= */
function initContentRows() {
    $$('.content-row__track').forEach((track) => {
        const row = track.closest('.content-row');
        const prev = $(`[data-row-prev="${track.id}"]`);
        const next = $(`[data-row-next="${track.id}"]`);

        const updateState = () => {
            const max = track.scrollWidth - track.clientWidth - 4;
            const atStart = track.scrollLeft <= 4;
            const atEnd = track.scrollLeft >= max;
            if (prev) prev.disabled = atStart;
            if (next) next.disabled = atEnd;
            row.classList.toggle('can-prev', !atStart);
            row.classList.toggle('can-next', !atEnd);
        };

        const scrollByPage = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: 'smooth' });

        if (prev) prev.addEventListener('click', () => scrollByPage(-1));
        if (next) next.addEventListener('click', () => scrollByPage(1));
        track.addEventListener('scroll', updateState, { passive: true });
        window.addEventListener('resize', updateState);
        updateState();
    });
}

/* =========================================================
   09. FAVORITES & WATCHLIST
   ========================================================= */
function syncButtonStates() {
    const favs = Store.read(STORAGE_KEYS.favorites);
    const list = Store.read(STORAGE_KEYS.watchlist);

    $$('.js-favorite, .js-favorite-circle').forEach((btn) => {
        const active = favs.includes(btn.dataset.movieId);
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
        const icon = btn.querySelector('i');
        if (btn.classList.contains('js-favorite-circle')) icon.className = `bi ${active ? 'bi-heart-fill' : 'bi-heart'}`;
    });

    $$('.js-watchlist').forEach((btn) => {
        const active = list.includes(btn.dataset.movieId);
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
        btn.querySelector('i').className = `bi ${active ? 'bi-check-lg' : 'bi-plus-lg'}`;
        btn.title = active ? 'Remove from My List' : 'Add to My List';
    });

    const countEl = $('[data-watchlist-count]');
    if (countEl) countEl.textContent = list.length ? list.length : '';
}

function toggleFavorite(id, btn) {
    const added = Store.toggle(STORAGE_KEYS.favorites, id);
    const title = (CATALOG[id] && CATALOG[id].title) || 'Title';
    syncButtonStates();
    renderMyList();
    if (btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    showToast(added ? 'Added to Favorites' : 'Removed from Favorites', title, added ? 'accent' : 'info', added ? 'bi-heart-fill' : 'bi-heart');
}

function toggleWatchlist(id) {
    const added = Store.toggle(STORAGE_KEYS.watchlist, id);
    const title = (CATALOG[id] && CATALOG[id].title) || 'Title';
    syncButtonStates();
    renderMyList();
    showToast(added ? 'Added to My List' : 'Removed from My List', title, added ? 'success' : 'info', added ? 'bi-bookmark-check-fill' : 'bi-bookmark-dash');
}

function initLibraryActions() {
    document.addEventListener('click', (e) => {
        const fav = e.target.closest('.js-favorite, .js-favorite-circle');
        if (fav) { e.preventDefault(); toggleFavorite(fav.dataset.movieId, fav); return; }

        const list = e.target.closest('.js-watchlist');
        if (list) { e.preventDefault(); toggleWatchlist(list.dataset.movieId); return; }

        const remove = e.target.closest('[data-remove-id]');
        if (remove) {
            const key = remove.dataset.removeFrom === 'favorites' ? STORAGE_KEYS.favorites : STORAGE_KEYS.watchlist;
            Store.toggle(key, remove.dataset.removeId);
            syncButtonStates();
            renderMyList();
        }
    });
    syncButtonStates();
}

/* =========================================================
   10. MY LIST PANEL (offcanvas)
   ========================================================= */
let activeListTab = 'watchlist';

function renderMyList() {
    const container = $('#myListItems');
    if (!container) return;
    const key = activeListTab === 'favorites' ? STORAGE_KEYS.favorites : STORAGE_KEYS.watchlist;
    const ids = Store.read(key).filter((id) => CATALOG[id]);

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
        const m = CATALOG[id];
        return `
          <div class="list-item">
            <img src="${TMDB.thumb(m.poster)}" alt="" loading="lazy">
            <div class="list-item__info">
              <a href="${getDetailUrl(id)}">${escapeHtml(m.title)}</a>
              <small>${m.year} · ${m.type === 'series' ? 'Series' : 'Movie'} · ${getDurationLabel(m)} · ★ ${m.rating}</small>
            </div>
            <button class="list-item__remove" type="button" data-remove-id="${id}" data-remove-from="${activeListTab}" aria-label="Remove ${escapeHtml(m.title)}"><i class="bi bi-x-circle"></i></button>
          </div>`;
    }).join('');
}

function initMyListPanel() {
    $$('[data-list-tab]').forEach((tab) => {
        tab.addEventListener('click', () => {
            activeListTab = tab.dataset.listTab;
            $$('[data-list-tab]').forEach((t) => {
                const on = t === tab;
                t.classList.toggle('is-active', on);
                t.setAttribute('aria-selected', String(on));
            });
            renderMyList();
        });
    });
    renderMyList();
}

/* =========================================================
   11. MOVIE PREVIEW MODAL
   ========================================================= */
let previewModal = null;

function openPreview(id) {
    const m = CATALOG[id];
    if (!m) return;

    $('#previewBackdrop').src = TMDB.backdrop(m.backdrop);
    $('#previewBackdrop').alt = `${m.title} backdrop`;
    $('#previewTitle').textContent = m.title;
    $('#previewBadge').textContent = m.type === 'series' ? 'TV Series' : 'Movie';
    $('#previewDesc').textContent = m.desc;
    $('#previewGenres').textContent = m.genres.join(', ');
    $('#previewDirector').textContent = m.director || '—';
    $('#previewMeta').innerHTML = `
        <span class="imdb"><span class="imdb__logo">IMDb</span>${m.rating.toFixed(1)}</span>
        <span class="meta-dot">${m.year}</span>
        <span class="meta-dot">${getDurationLabel(m)}</span>
        <span class="age-rating">${escapeHtml(m.age)}</span>
        <span class="cv-badge cv-badge--outline">4K UHD</span>`;
    $('#previewWatch').href = getDetailUrl(id) + '&play=true';
    $('#previewDetailLink').href = getDetailUrl(id);
    $('#previewList').dataset.movieId = id;
    $('#previewFav').dataset.movieId = id;
    $('#previewPlaying').classList.remove('is-visible');
    syncButtonStates();

    previewModal.show();
}

function openDatabasePreview(button) {
    const data = button.dataset;

    const title = data.previewTitle || '';
    const image = data.previewImage || '';
    const description = data.previewDescription || '';

    $('#previewBackdrop').src = image;
    $('#previewBackdrop').alt = `${title} backdrop`;

    $('#previewTitle').textContent = title;
    $('#previewBadge').textContent = 'Movie';

    $('#previewDesc').textContent = description;
    $('#previewGenres').textContent = data.previewGenre || '—';

    // Film entity'sinde yönetmen alanı bulunmadığı için gizliyoruz.
    const directorRow = $('#previewDirector')?.closest('div');

    if (directorRow) {
        directorRow.hidden = true;
    }

    const qualityHtml = data.previewQuality
        ? `<span class="cv-badge cv-badge--outline">${escapeHtml(data.previewQuality)}</span>`
        : '';

    $('#previewMeta').innerHTML = `
        <span class="imdb">
            <span class="imdb__logo">IMDb</span>
            ${escapeHtml(data.previewRating || '0.0')}
        </span>

        <span class="meta-dot">
            ${escapeHtml(data.previewYear || '')}
        </span>

        <span class="meta-dot">
            ${escapeHtml(data.previewDuration || '')}
        </span>

        <span class="age-rating">
            ${escapeHtml(data.previewAge || '')}
        </span>

        ${qualityHtml}
    `;

    const detailUrl = data.detailUrl || '#';

    $('#previewWatch').href = detailUrl;
    $('#previewDetailLink').href = detailUrl;

    // Veritabanı filmi için gerçek kullanıcı listesi henüz bağlı değil.
    // Statik CATALOG kullanan eski butonları bu görünümde göstermiyoruz.
    $('#previewList').hidden = true;
    $('#previewFav').hidden = true;

    // Gerçek fragman entegrasyonu yapılana kadar sahte oynatma butonunu gizle.
    $('#previewPlayBtn').hidden = true;
    $('#previewPlaying').classList.remove('is-visible');

    previewModal.show();
}

function initPreviewModal() {
    previewModal = new bootstrap.Modal('#previewModal');

    document.addEventListener('click', (e) => {

        const dbPreview = e.target.closest('.js-db-preview');

        if (dbPreview) {
            e.preventDefault();
            openDatabasePreview(dbPreview);
            return;
        }

        const preview = e.target.closest('.js-preview');

        if (preview) {
            e.preventDefault();
            openPreview(preview.dataset.movieId);
            return;
        }

        const play = e.target.closest('.js-play');

        if (play) {
            e.preventDefault();

            const m = CATALOG[play.dataset.movieId];

            openPreview(play.dataset.movieId);

            setTimeout(() => startTrailer(m ? m.title : ''), 350);
        }
    });

    $('#previewPlayBtn').addEventListener('click', () => startTrailer($('#previewTitle').textContent));
    $('#previewModal').addEventListener('hidden.bs.modal', () => $('#previewPlaying').classList.remove('is-visible'));
}

function startTrailer(title) {
    const layer = $('#previewPlaying');
    $('#previewPlayingText').textContent = `Loading ${title} in 4K…`;
    layer.classList.remove('is-visible');
    void layer.offsetWidth;
    layer.classList.add('is-visible');
    setTimeout(() => {
        if (layer.classList.contains('is-visible')) $('#previewPlayingText').textContent = 'Player demo — streaming is available in the full CineVerse app.';
    }, 2300);
}

/* =========================================================
   12. AI RECOMMENDATION SIMULATION
   ========================================================= */
const AI_INTENTS = [
    { keys: ['mind', 'bending', 'twist', 'brain', 'complex', 'puzzle'], tags: ['mind-bending'], label: 'mind-bending stories' },
    { keys: ['sci-fi', 'scifi', 'science', 'space', 'future', 'alien', 'galaxy'], tags: ['sci-fi'], label: 'science fiction' },
    { keys: ['psycholog', 'thriller', 'suspense', 'tense', 'dark'], tags: ['psychological', 'thriller'], label: 'psychological thrills' },
    { keys: ['comedy', 'comedies', 'funny', 'laugh', 'feel-good', 'feel good', 'happy', 'light'], tags: ['comedy', 'feel-good', 'fun'], label: 'feel-good fun' },
    { keys: ['tonight', 'now', 'watch tonight', 'popular', 'something'], tags: ['tonight'], label: 'crowd-pleasers for tonight' },
    { keys: ['hidden', 'gem', 'underrated'], tags: ['hidden-gem'], label: 'hidden gems' },
    { keys: ['short', 'under 90', 'quick', '90 minutes', 'minutes'], tags: ['short'], label: 'shorter runtimes', maxRuntime: 100 },
    { keys: ['horror', 'scary', 'zombie', 'creepy'], tags: ['horror'], label: 'horror' },
    { keys: ['action', 'fight', 'explosive', 'adrenaline'], tags: ['action'], label: 'high-octane action' },
    { keys: ['cry', 'emotional', 'sad', 'moving', 'heart'], tags: ['emotional', 'drama'], label: 'emotional storytelling' },
    { keys: ['crime', 'gangster', 'mafia', 'heist'], tags: ['crime'], label: 'crime sagas' },
    { keys: ['animat', 'cartoon', 'family', 'kids'], tags: ['animation'], label: 'animation' },
    { keys: ['epic', 'history', 'historical', 'war'], tags: ['epic', 'history'], label: 'epic scale' }
];

function getRecommendations(prompt) {
    const q = prompt.toLowerCase();
    const intents = AI_INTENTS.filter((intent) => intent.keys.some((k) => q.includes(k)));
    const wantedTags = new Set(intents.flatMap((i) => i.tags));
    const maxRuntime = intents.find((i) => i.maxRuntime);

    let scored = Object.entries(CATALOG).map(([id, m]) => {
        let score = m.rating * 2;
        m.tags.forEach((t) => { if (wantedTags.has(t)) score += 12; });
        if (q.includes(m.title.toLowerCase())) score += 30;
        if (maxRuntime && m.type === 'movie') score += Math.max(0, 140 - m.runtime) / 2;
        if (maxRuntime && m.type === 'series') score -= 40;
        return { id, m, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 4);
    const best = top[0] ? top[0].score : 1;
    top.forEach((r, i) => { r.match = Math.max(78, Math.min(99, Math.round(99 - (best - r.score) * 0.6 - i))); });

    const labels = intents.map((i) => i.label);
    return { results: top, labels: labels.length ? labels : ['your taste profile', 'top-rated picks'] };
}

function renderAiLoading(container) {
    container.innerHTML = `
        <div class="ai-results__head"><div class="ai-thinking"><span class="ai-thinking__dots"><span></span><span></span><span></span></span>CineVerse AI is analyzing 12,000+ titles…</div></div>
        <div class="ai-results__grid">${'<div class="ai-skeleton"></div>'.repeat(4)}</div>`;
    container.classList.add('is-visible');
}

function renderAiResults(container, prompt, data) {
    container.innerHTML = `
        <div class="ai-results__head">
          <p><i class="bi bi-stars text-danger me-1"></i>Picked for “<strong>${escapeHtml(prompt)}</strong>” · based on ${escapeHtml(data.labels.slice(0, 2).join(' & '))}</p>
          <button class="link-arrow bg-transparent border-0 p-0" type="button" id="aiReset">Clear<i class="bi bi-x"></i></button>
        </div>
        <div class="ai-results__grid">
          ${data.results.map((r, i) => `
            <button class="ai-result js-preview" type="button" data-movie-id="${r.id}" style="animation-delay:${i * 90}ms">
              <img src="${TMDB.thumb(r.m.poster)}" alt="" loading="lazy">
              <span>
                <span class="ai-result__title d-block">${escapeHtml(r.m.title)}</span>
                <span class="ai-result__meta d-block">${r.m.year} · ${escapeHtml(r.m.genres.slice(0, 2).join(', '))}</span>
                <span class="ai-result__meta d-block">${getDurationLabel(r.m)} · ★ ${r.m.rating}</span>
                <span class="ai-result__match">${r.match}% match</span>
              </span>
            </button>`).join('')}
        </div>`;
    $('#aiReset').addEventListener('click', () => {
        container.classList.remove('is-visible');
        container.innerHTML = '';
        $('#aiInput').value = '';
        $$('.ai-chip').forEach((c) => c.classList.remove('is-active'));
    });
}

function initAiRecommendations() {
    const form = $('#aiForm');
    const input = $('#aiInput');
    const container = $('#aiResults');
    const submit = $('#aiSubmit');

    const run = (prompt) => {
        if (!prompt.trim()) {
            input.focus();
            showToast('Tell us your mood', 'Type a request or pick a suggestion', 'info', 'bi-magic');
            return;
        }
        submit.disabled = true;
        renderAiLoading(container);
        setTimeout(() => {
            renderAiResults(container, prompt.trim(), getRecommendations(prompt));
            submit.disabled = false;
        }, 1300);
    };

    form.addEventListener('submit', (e) => { e.preventDefault(); run(input.value); });

    $$('.ai-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
            $$('.ai-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
            input.value = chip.dataset.prompt;
            run(chip.dataset.prompt);
        });
    });
}

/* =========================================================
   13. SMOOTH SCROLL, BACK-TO-TOP & REVEAL
   ========================================================= */
function initSmoothScroll() {
    $$('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (link.hasAttribute('data-bs-toggle')) return;
            const id = link.getAttribute('href');
            if (id.length < 2) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.replaceState(null, '', id);
        });
    });
}

function initBackToTop() {
    const btn = $('#backToTop');
    const update = () => btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.9);
    window.addEventListener('scroll', update, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    update();
}

function initRevealOnScroll() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
        });
    }, { threshold: 0.08 });
    items.forEach((el) => io.observe(el));
}

/* =========================================================
   14. IMAGE FALLBACK & FOOTER
   ========================================================= */
function initImageFallbacks() {
    const handle = (img) => {
        const holder = img.closest('.poster-card__media, .landscape-card__media, .hero-slide__media, .featured-banner__media, .genre-card');
        if (!holder) { img.style.visibility = 'hidden'; return; }
        if (!holder.dataset.fallbackTitle) {
            const card = img.closest('[data-movie-id]');
            const id = card && card.dataset.movieId;
            holder.dataset.fallbackTitle = (id && CATALOG[id] && holder.matches('.poster-card__media, .landscape-card__media')) ? CATALOG[id].title : '';
        }
        holder.classList.add('img-fallback');
    };
    document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') handle(e.target); }, true);
    $$('img').forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) handle(img); });
}

function initFooter() {
    $('#copyrightYear').textContent = new Date().getFullYear();
    $('#languageSelect').addEventListener('change', (e) => {
        const label = e.target.options[e.target.selectedIndex].text;
        showToast('Language updated', `Display language set to ${label}`, 'info', 'bi-globe2');
    });
    $$('.app-badge').forEach((badge) => badge.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Coming soon', 'The CineVerse app launches in 2027', 'info', 'bi-phone');
    }));
}

/* =========================================================
   15. INIT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlider();
    initImageFallbacks();
    initNavbar();
    initSearch();
    initContentRows();
    initLibraryActions();
    initMyListPanel();
    initPreviewModal();
    initAiRecommendations();
    initSmoothScroll();
    initBackToTop();
    initRevealOnScroll();
    initFooter();
});