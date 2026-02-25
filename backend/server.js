const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory movie database
const movies = [
    {
        id: 1,
        name: "Stranger Things",
        year: "2016",
        rating: 8.7,
        logo: "https://via.placeholder.com/200x50/000000/ff0000?text=STRANGER+THINGS",
        poster: "/posters/stranger things.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        status: "idle",
        cast: "Winona Ryder, David Harbour, Finn Wolfhard",
        creator: "The Duffer Brothers",
        genres: ["Sci-Fi", "Horror", "Drama"],
        stills: [
            "https://image.tmdb.org/t/p/w780/56v2KjHUEp1z6Yp99C486v7F3yP.jpg",
            "https://image.tmdb.org/t/p/w780/x2i03lsLt79T96vUzt79pNi66vU.jpg"
        ]
    },
    {
        id: 2,
        name: "Wednesday",
        year: "2022",
        rating: 8.1,
        poster: "/posters/wednesday.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
        status: "idle",
        cast: "Jenna Ortega, Gwendoline Christie",
        creator: "Alfred Gough, Miles Millar",
        genres: ["Comedy", "Fantasy", "Mystery"],
        stills: ["https://image.tmdb.org/t/p/w780/9PFonB9tV316oqGJeA76lywz1X.jpg"]
    },
    {
        id: 3,
        name: "Bridgerton",
        year: "2020",
        rating: 8.2,
        poster: "/posters/bridgerton.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
        status: "idle",
        cast: "Nicola Coughlan, Luke Newton",
        creator: "Chris Van Dusen",
        genres: ["Drama", "Romance"],
        stills: ["https://image.tmdb.org/t/p/w780/xyS0m7vXfkSTp9Sr0ZgS0UB8St.jpg"]
    },
    {
        id: 4,
        name: "Money Heist",
        year: "2017",
        rating: 8.2,
        poster: "/posters/MoneyHeist-NetflixTVShowPosterFanArt_62fc0027-472f-4bee-9b1c-e3a5de20b345.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
        status: "idle",
        cast: "Álvaro Morte, Úrsula Corberó",
        creator: "Álex Pina",
        genres: ["Crime", "Drama", "Thriller"],
        stills: ["https://image.tmdb.org/t/p/w780/reksC_msX_m9vUzt79pNi66vU.jpg"]
    },
    {
        id: 5,
        name: "The Crown",
        year: "2016",
        rating: 8.6,
        poster: "/posters/crown.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        status: "idle",
        cast: "Claire Foy, Olivia Colman",
        creator: "Peter Morgan",
        genres: ["Drama", "History"],
        stills: ["https://image.tmdb.org/t/p/w780/o7O9W8C9M4M8v8O8O8O8O8O8O8.jpg"]
    },
    {
        id: 6,
        name: "Black Mirror",
        year: "2011",
        rating: 8.7,
        poster: "/posters/black mirror.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        status: "idle",
        cast: "Various",
        creator: "Charlie Brooker",
        genres: ["Sci-Fi", "Thriller"],
        stills: ["https://image.tmdb.org/t/p/w780/7WsyChvX9m6C978pP70L6A0G9Rz.jpg"]
    },
    {
        id: 7,
        name: "The Witcher",
        year: "2019",
        rating: 8.1,
        poster: "/posters/the witcher.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
        status: "idle",
        cast: "Henry Cavill",
        creator: "Lauren Schmidt Hissrich",
        genres: ["Fantasy"],
        stills: ["https://image.tmdb.org/t/p/w780/z3ofp556G5C8T9T6vUzt79pNi66vU.jpg"]
    },
    {
        id: 8,
        name: "Squid Game",
        year: "2021",
        rating: 8.1,
        poster: "/posters/squid game.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        status: "idle",
        cast: "Lee Jung-jae",
        creator: "Hwang Dong-hyuk",
        genres: ["Thriller", "Drama"],
        stills: ["https://image.tmdb.org/t/p/w780/dDlE6msXm9vUzt79pNi66vU.jpg"]
    },
    {
        id: 9,
        name: "The Boys",
        year: "2019",
        rating: 8.7,
        poster: "/posters/the-boys-pictures-1fe3hnl120ch1bc6.jpg",
        streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
        status: "idle",
        cast: "Karl Urban",
        creator: "Eric Kripke",
        genres: ["Action", "Sci-Fi"],
        stills: ["https://image.tmdb.org/t/p/w780/mY7pTBG796umr9Uzt79pNi66vU.jpg"]
    }
];

// GET /movies - Return all movies
app.get('/movies', (req, res) => {
    try {
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch movies' });
    }
});

// POST /play/:movieId - Simulate playback
app.post('/play/:movieId', (req, res) => {
    try {
        const movieId = parseInt(req.params.movieId);
        const movie = movies.find(m => m.id === movieId);

        if (!movie) {
            return res.status(404).json({ error: 'Movie not found' });
        }

        // Simulate stream initialization delay
        setTimeout(() => {
            movie.status = 'playing';
            res.status(200).json({
                message: 'Playback started',
                movie: movie
            });
        }, 1000);

    } catch (error) {
        res.status(500).json({ error: 'Failed to start playback' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});