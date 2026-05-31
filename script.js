$(function() {
    const $sections = $('section');
    const $navLinks = $('.nav-link');
    const $rankingGrid = $('#ranking-grid');
    const $genreTabs = $('#genre-tabs');
    const $genreGrid = $('#genre-grid');
    const $hamburger = $('#hamburger-menu');
    const $navMenu = $('#nav-menu');

    const movieRankings = [
        { rank: 1, title: 'The Shawshank Redemption', year: 1994, rating: 9.3, poster: 'images/TheshawshankRedemption.jpeg', director: 'Frank Darabont', genre: 'Drama', cast: 'Tim Robbins, Morgan Freeman' },
        { rank: 2, title: 'The Godfather', year: 1972, rating: 9.2, poster: 'images/thegodfather.jpeg', director: 'Francis Ford Coppola', genre: 'Crime, Drama', cast: 'Marlon Brando, Al Pacino' },
        { rank: 3, title: 'The Dark Knight', year: 2008, rating: 9.0, poster: 'images/thedarkknight.jpeg', director: 'Christopher Nolan', genre: 'Action, Crime', cast: 'Christian Bale, Heath Ledger' },
        { rank: 4, title: 'The Godfather Part II', year: 1974, rating: 9.0, poster: 'images/father2.jpeg', director: 'Francis Ford Coppola', genre: 'Crime, Drama', cast: 'Al Pacino, Robert De Niro' },
        { rank: 5, title: '12 Angry Men', year: 1957, rating: 8.9, poster: 'images/angry.jpeg', director: 'Sidney Lumet', genre: 'Drama', cast: 'Henry Fonda, Lee J. Cobb' },
        { rank: 6, title: 'Schindler\'s List', year: 1993, rating: 8.9, poster: 'images/list.jpeg', director: 'Steven Spielberg', genre: 'Biography, Drama', cast: 'Liam Neeson, Ralph Fiennes' },
        { rank: 7, title: 'The Lord of the Rings: The Return of the King', year: 2003, rating: 8.9, poster: 'images/ring2.jpeg', director: 'Peter Jackson', genre: 'Adventure, Fantasy', cast: 'Elijah Wood, Viggo Mortensen' },
        { rank: 8, title: 'Pulp Fiction', year: 1994, rating: 8.9, poster: 'images/pulp.jpeg', director: 'Quentin Tarantino', genre: 'Crime, Drama', cast: 'John Travolta, Uma Thurman' },
        { rank: 9, title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, rating: 8.8, poster: 'images/ring.jpeg', director: 'Peter Jackson', genre: 'Adventure, Fantasy', cast: 'Elijah Wood, Ian McKellen' },
        { rank: 10, title: 'The Lord of the Rings: The Two Towers', year: 2002, rating: 8.7, poster: 'images/ring3.jpeg', director: 'Peter Jackson', genre: 'Adventure, Fantasy', cast: 'Elijah Wood, Viggo Mortensen' },
        { rank: 11, title: 'The Good, the Bad and the Ugly', year: 1966, rating: 8.8, poster: 'images/good.jpeg', director: 'Sergio Leone', genre: 'Western', cast: 'Clint Eastwood, Eli Wallach' },
        { rank: 12, title: 'Forrest Gump', year: 1994, rating: 8.8, poster: 'images/forest.jpeg', director: 'Robert Zemeckis', genre: 'Drama, Romance', cast: 'Tom Hanks, Robin Wright' },
        { rank: 13, title: 'Fight Club', year: 1999, rating: 8.8, poster: 'images/club.jpeg', director: 'David Fincher', genre: 'Drama', cast: 'Brad Pitt, Edward Norton' },
        { rank: 14, title: 'Inception', year: 2010, rating: 8.7, poster: 'images/incep.jpeg', director: 'Christopher Nolan', genre: 'Sci-Fi, Thriller', cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt' },
        { rank: 15, title: 'Star Wars: Episode V - The Empire Strikes Back', year: 1980, rating: 8.7, poster: 'images/star.jpeg', director: 'Irvin Kershner', genre: 'Action, Adventure', cast: 'Mark Hamill, Harrison Ford' },
        { rank: 16, title: 'The Matrix', year: 1999, rating: 8.7, poster: 'images/matrix.jpeg', director: 'The Wachowskis', genre: 'Action, Sci-Fi', cast: 'Keanu Reeves, Laurence Fishburne' },
        { rank: 17, title: 'Goodfellas', year: 1990, rating: 8.7, poster: 'images/fella.jpeg', director: 'Martin Scorsese', genre: 'Crime, Drama', cast: 'Robert De Niro, Ray Liotta' },
        { rank: 18, title: 'One Flew Over the Cuckoo\'s Nest', year: 1975, rating: 8.7, poster: 'images/bird.jpeg', director: 'Miloš Forman', genre: 'Drama', cast: 'Jack Nicholson, Louise Fletcher' },
        { rank: 19, title: 'Se7en', year: 1995, rating: 8.6, poster: 'images/seven.jpeg', director: 'David Fincher', genre: 'Crime, Drama', cast: 'Brad Pitt, Morgan Freeman' },
        { rank: 20, title: 'City of God', year: 2002, rating: 8.6, poster: 'images/city.jpeg', director: 'Fernando Meirelles', genre: 'Crime, Drama', cast: 'Alexandre Rodrigues, Leandro Firmino' },
        { rank: 21, title: 'The Silence of the Lambs', year: 1991, rating: 8.6, poster: 'images/lambs.jpeg', director: 'Jonathan Demme', genre: 'Crime, Drama', cast: 'Jodie Foster, Anthony Hopkins' },
        { rank: 22, title: 'It\'s a Wonderful Life', year: 1946, rating: 8.6, poster: 'images/life.jpeg', director: 'Frank Capra', genre: 'Drama, Family', cast: 'James Stewart, Donna Reed' },
        { rank: 23, title: 'Life Is Beautiful', year: 1997, rating: 8.6, poster: 'images/beatiful.jpeg', director: 'Roberto Benigni', genre: 'Comedy, Drama', cast: 'Roberto Benigni, Nicoletta Braschi' },
        { rank: 24, title: 'The Usual Suspects', year: 1995, rating: 8.5, poster: 'images/usual.jpeg', director: 'Bryan Singer', genre: 'Crime, Mystery', cast: 'Kevin Spacey, Gabriel Byrne' },
        { rank: 25, title: 'Léon: The Professional', year: 1994, rating: 8.5, poster: 'images/leon.jpeg', director: 'Luc Besson', genre: 'Crime, Drama', cast: 'Jean Reno, Natalie Portman' },
        { rank: 26, title: 'Saving Private Ryan', year: 1998, rating: 8.6, poster: 'images/ryan.jpeg', director: 'Steven Spielberg', genre: 'Drama, War', cast: 'Tom Hanks, Matt Damon' },
        { rank: 27, title: 'The Green Mile', year: 1999, rating: 8.5, poster: 'images/green.jpeg', director: 'Frank Darabont', genre: 'Drama, Fantasy', cast: 'Tom Hanks, Michael Clarke Duncan' },
        { rank: 28, title: 'Interstellar', year: 2014, rating: 8.6, poster: 'images/inter.jpeg', director: 'Christopher Nolan', genre: 'Adventure, Sci-Fi', cast: 'Matthew McConaughey, Anne Hathaway' },
        { rank: 29, title: 'Parasite', year: 2019, rating: 8.6, poster: 'images/para.jpeg', director: 'Bong Joon Ho', genre: 'Drama, Thriller', cast: 'Song Kang-ho, Lee Sun-kyun' },
        { rank: 30, title: 'Spirited Away', year: 2001, rating: 8.6, poster: 'images/away.jpeg', director: 'Hayao Miyazaki', genre: 'Animation, Fantasy', cast: 'Rumi Hiiragi, Miyu Irino' },
        { rank: 31, title: 'Gladiator', year: 2000, rating: 8.5, poster: 'images/gla.jpeg', director: 'Ridley Scott', genre: 'Action, Drama', cast: 'Russell Crowe, Joaquin Phoenix' },
        { rank: 32, title: 'The Prestige', year: 2006, rating: 8.5, poster: 'images/pre.jpeg', director: 'Christopher Nolan', genre: 'Drama, Mystery', cast: 'Hugh Jackman, Christian Bale' },
        { rank: 33, title: 'The Lion King', year: 1994, rating: 8.5, poster: 'images/king.jpeg', director: 'Roger Allers', genre: 'Animation, Adventure', cast: 'Matthew Broderick, Jeremy Irons' },
        { rank: 34, title: 'Whiplash', year: 2014, rating: 8.5, poster: 'images/whip.jpeg', director: 'Damien Chazelle', genre: 'Drama, Music', cast: 'Miles Teller, J.K. Simmons' },
        { rank: 35, title: 'The Departed', year: 2006, rating: 8.5, poster: 'images/difa.jpeg', director: 'Martin Scorsese', genre: 'Crime, Drama', cast: 'Leonardo DiCaprio, Matt Damon' },
        { rank: 36, title: 'Back to the Future', year: 1985, rating: 8.5, poster: 'images/back.jpeg', director: 'Robert Zemeckis', genre: 'Adventure, Comedy', cast: 'Michael J. Fox, Christopher Lloyd' },
        { rank: 37, title: 'Terminator 2: Judgment Day', year: 1991, rating: 8.5, poster: 'images/termi.jpeg', director: 'James Cameron', genre: 'Action, Sci-Fi', cast: 'Arnold Schwarzenegger, Linda Hamilton' },
        { rank: 38, title: 'American Beauty', year: 1999, rating: 8.4, poster: 'images/ameri.jpeg', director: 'Sam Mendes', genre: 'Drama', cast: 'Kevin Spacey, Annette Bening' },
        { rank: 39, title: 'The Intouchables', year: 2011, rating: 8.5, poster: 'images/unter.jpeg', director: 'Olivier Nakache, Éric Toledano', genre: 'Biography, Comedy', cast: 'François Cluzet, Omar Sy' },
        { rank: 40, title: 'Joker', year: 2019, rating: 8.4, poster: 'images/joker.jpeg', director: 'Todd Phillips', genre: 'Crime, Drama', cast: 'Joaquin Phoenix, Robert De Niro' },
        { rank: 41, title: 'Avengers: Endgame', year: 2019, rating: 8.4, poster: 'images/end.jpeg', director: 'Anthony Russo, Joe Russo', genre: 'Action, Adventure', cast: 'Robert Downey Jr., Chris Evans' },
        { rank: 42, title: 'Django Unchained', year: 2012, rating: 8.4, poster: 'images/djanggo.jpeg', director: 'Quentin Tarantino', genre: 'Drama, Western', cast: 'Jamie Foxx, Christoph Waltz' },
        { rank: 43, title: 'WALL·E', year: 2008, rating: 8.4, poster: 'images/wall.jpeg', director: 'Andrew Stanton', genre: 'Animation, Adventure', cast: 'Ben Burtt, Elissa Knight' },
        { rank: 44, title: 'The Shining', year: 1980, rating: 8.4, poster: 'images/shining.jpeg', director: 'Stanley Kubrick', genre: 'Drama, Horror', cast: 'Jack Nicholson, Shelley Duvall' },
        { rank: 45, title: 'Toy Story', year: 1995, rating: 8.3, poster: 'images/toystory.jpeg', director: 'John Lasseter', genre: 'Animation, Adventure', cast: 'Tom Hanks, Tim Allen' },
        { rank: 46, title: 'The Dark Knight Rises', year: 2012, rating: 8.4, poster: 'images/rise.jpeg', director: 'Christopher Nolan', genre: 'Action, Drama', cast: 'Christian Bale, Tom Hardy' },
        { rank: 47, title: 'The Truman Show', year: 1998, rating: 8.1, poster: 'images/thetruman.jpeg', director: 'Peter Weir', genre: 'Comedy, Drama', cast: 'Jim Carrey, Laura Linney' },
        { rank: 48, title: 'Coco', year: 2017, rating: 8.4, poster: 'images/coco.jpeg', director: 'Lee Unkrich', genre: 'Animation, Family', cast: 'Anthony Gonzalez, Gael García Bernal' },
        { rank: 49, title: 'The Lives of Others', year: 2006, rating: 8.4, poster: 'images/other.jpeg', director: 'Florian Henckel von Donnersmarck', genre: 'Drama, Thriller', cast: 'Ulrich Mühe, Martina Gedeck' },
        { rank: 50, title: 'Citizen Kane', year: 1941, rating: 8.3, poster: 'images/kane.jpeg', director: 'Orson Welles', genre: 'Drama, Mystery', cast: 'Orson Welles, Joseph Cotten' }
    ];

    function renderRankings() {
        if (!$rankingGrid.length) return;
        const sorted = movieRankings.slice().sort(function(a, b) { return b.rating - a.rating; });
        $rankingGrid.html(sorted.map(function(movie, idx) {
            const displayRank = idx + 1;
            const posterSrc = movie.poster;
            return '\n        <article class="ranking-card">\n            <div class="poster-wrap">\n                <img src="' + posterSrc + '" alt="' + movie.title + ' poster" class="poster-img" onerror="this.onerror=null; this.src=\'https://placehold.co/300x450/111111/ffffff?text=No+Image\';">\n                <div class="rank-badge">#' + displayRank + '</div>\n                <div class="poster-overlay">\n                    <div>\n                        <h4>' + movie.title + '</h4>\n                        <p><strong>Director:</strong> ' + movie.director + '</p>\n                        <p><strong>Genre:</strong> ' + movie.genre + '</p>\n                        <p><strong>Cast:</strong> ' + movie.cast + '</p>\n                        <p><strong>Rating:</strong> ' + movie.rating.toFixed(1) + '</p>\n                        <p><strong>Year:</strong> ' + movie.year + '</p>\n                    </div>\n                </div>\n            </div>\n            <div class="rank-details">\n                <h3>' + movie.title + '</h3>\n                <p>' + movie.year + ' · Rating ' + movie.rating.toFixed(1) + '</p>\n            </div>\n        </article>\n    ';
        }).join(''));
    }

    const watchedMovies = [
        { title: 'Joker', myRating: 9.8 },
        { title: 'Interstellar', myRating: 9.7 },
        { title: 'The Shawshank Redemption', myRating: 9.6 },
        { title: 'The Lord of the Rings: The Fellowship of the Ring', myRating: 9.5 },
        { title: 'The Lord of the Rings: The Two Towers', myRating: 9.5 },
        { title: 'The Lord of the Rings: The Return of the King', myRating: 9.5 },
        { title: 'Life Is Beautiful', myRating: 9.4 },
        { title: 'The Dark Knight', myRating: 9.3 },
        { title: 'Toy Story', myRating: 9.2 },
        { title: 'WALL·E', myRating: 9.1 },
        { title: 'Avengers: Endgame', myRating: 8.9 },
        { title: 'The Silence of the Lambs', myRating: 8.8 },
        { title: 'Forrest Gump', myRating: 8.7 },
        { title: 'Léon: The Professional', myRating: 8.6 },
        { title: 'Saving Private Ryan', myRating: 8.5 },
        { title: 'The Intouchables', myRating: 8.5 },
        { title: 'The Truman Show', myRating: 8.5 },
        { title: 'The Matrix', myRating: 8.5 },
        { title: 'Parasite', myRating: 8.5 },
        { title: 'Inception', myRating: 8.5 },
        { title: 'Spirited Away', myRating: 8.5 },
        { title: 'The Lion King', myRating: 8.5 },
        { title: 'Gladiator', myRating: 8.5 },
        { title: 'Whiplash', myRating: 8.5 },
        { title: 'Coco', myRating: 8.5 },
        { title: 'The Shining', myRating: 8.5 },
        { title: 'Back to the Future', myRating: 8.5 }
    ];

    function getWatchedTitles() {
        return watchedMovies.map(function(item) { return item.title; });
    }

    function getMyRating(title) {
        const watched = watchedMovies.find(function(item) { return item.title === title; });
        return watched ? watched.myRating : null;
    }

    function getUniqueGenres() {
        const genreSet = new Set();
        movieRankings.forEach(function(movie) {
            movie.genre.split(',').forEach(function(item) {
                genreSet.add(item.trim());
            });
        });
        return Array.from(genreSet).sort();
    }

    function renderGenreTabs() {
        const genres = ['내가 본 영화'].concat(getUniqueGenres());
        $genreTabs.html(genres.map(function(genre, index) {
            const activeClass = genre === '내가 본 영화' ? ' active' : '';
            return '<button type="button" class="genre-tab' + activeClass + '" data-genre="' + genre + '">' + genre + '</button>';
        }).join(''));
    }

    function renderGenreMovies(selectedGenre) {
        const filterGenre = selectedGenre || '내가 본 영화';
        let movies = [];
        let isWatched = false;

        if (filterGenre === '전체') {
            movies = movieRankings.slice();
        } else if (filterGenre === '내가 본 영화') {
            isWatched = true;
            movies = movieRankings.filter(function(movie) {
                return getWatchedTitles().includes(movie.title);
            });
            movies.sort(function(a, b) {
                const aIndex = watchedMovies.findIndex(function(item) { return item.title === a.title; });
                const bIndex = watchedMovies.findIndex(function(item) { return item.title === b.title; });
                return aIndex - bIndex;
            });
        } else {
            movies = movieRankings.filter(function(movie) {
                return movie.genre.split(',').map(function(item) { return item.trim(); }).includes(filterGenre);
            });
            const sorted = movies.slice().sort(function(a, b) { return b.rating - a.rating; });
            movies = sorted;
        }

        if (!isWatched && filterGenre !== '전체') {
            const sorted = movies.slice().sort(function(a, b) { return b.rating - a.rating; });
            movies = sorted;
        }

        if (!$genreGrid.length) return;
        if (!movies.length) {
            $genreGrid.html('<p style="text-align:center; width:100%;">표시할 영화가 없습니다.</p>');
            return;
        }
        $genreGrid.html(movies.map(function(movie, idx) {
            const displayRank = idx + 1;
            const myRating = isWatched ? getMyRating(movie.title) : null;
            const displayRating = myRating !== null ? myRating.toFixed(1) : movie.rating.toFixed(1);
            const ratingLabel = myRating !== null ? 'My Rating' : 'Rating';
            return '\n        <article class="ranking-card">\n            <div class="poster-wrap">\n                <img src="' + movie.poster + '" alt="' + movie.title + ' poster" class="poster-img" onerror="this.onerror=null; this.src=\'https://placehold.co/300x450/111111/ffffff?text=No+Image\';">\n                <div class="rank-badge">#' + displayRank + '</div>\n                <div class="poster-overlay">\n                    <div>\n                        <h4>' + movie.title + '</h4>\n                        <p><strong>Director:</strong> ' + movie.director + '</p>\n                        <p><strong>Genre:</strong> ' + movie.genre + '</p>\n                        <p><strong>Cast:</strong> ' + movie.cast + '</p>\n                        <p><strong>' + ratingLabel + ':</strong> ' + displayRating + '</p>\n                        <p><strong>Year:</strong> ' + movie.year + '</p>\n                    </div>\n                </div>\n            </div>\n            <div class="rank-details">\n                <h3>' + movie.title + '</h3>\n                <p>' + movie.year + ' · ' + ratingLabel + ' ' + displayRating + '</p>\n            </div>\n        </article>\n    ';
        }).join(''));
    }

    function showSection(sectionId) {
        $sections.each(function() {
            const $section = $(this);
            $section.toggleClass('active-section', $section.attr('id') === sectionId);
        });
    }

    function updateActiveNavLink($clickedLink) {
        $navLinks.css('color', '');
        $clickedLink.css('color', 'var(--primary-color)');
    }

    function setSectionFromHash() {
        const hash = window.location.hash || '#home';
        const targetId = hash.substring(1);
        const $matchedLink = $navLinks.filter('[href="' + hash + '"]');
        if ($matchedLink.length) {
            updateActiveNavLink($matchedLink);
            showSection(targetId);
        } else {
            updateActiveNavLink($navLinks.first());
            showSection('home');
        }
    }

    $navLinks.on('click', function(event) {
        event.preventDefault();
        const $this = $(this);
        const targetId = $this.attr('href').substring(1);
        window.location.hash = targetId;
        updateActiveNavLink($this);
        showSection(targetId);
        $hamburger.removeClass('active');
        $navMenu.removeClass('active');
    });

    $hamburger.on('click', function() {
        $hamburger.toggleClass('active');
        $navMenu.toggleClass('active');
    });

    $genreTabs.on('click', '.genre-tab', function() {
        const $button = $(this);
        const genre = $button.data('genre');
        $genreTabs.find('.genre-tab').removeClass('active');
        $button.addClass('active');
        renderGenreMovies(genre);
    });

    window.addEventListener('hashchange', function() {
        setSectionFromHash();
        $hamburger.removeClass('active');
        $navMenu.removeClass('active');
    });

    renderRankings();
    renderGenreTabs();
    renderGenreMovies('내가 본 영화');
    setSectionFromHash();
});
