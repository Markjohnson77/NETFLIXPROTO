import React, { useEffect } from 'react';
import { useMovies } from './context/MovieContext';
import Header from './components/Header';
import MovieGrid from './components/MovieGrid';
import FullScreenPlayer from './components/FullScreenPlayer';
import { AnimatePresence } from 'framer-motion';

function App() {
    const { movies, isLoading, selectedMovie, fetchMovies, activeFilter } = useMovies();

    useEffect(() => {
        fetchMovies();
    }, [fetchMovies]);

    // Dynamic Filtering Logic
    const getFilteredMovies = () => {
        switch (activeFilter) {
            case 'Movies':
                return movies.slice(0, 5);
            case 'Series':
                return movies.slice(5);
            case 'Library':
            case 'Home':
            default:
                return movies;
        }
    };

    const filteredMovies = getFilteredMovies();

    return (
        <div className="min-h-screen bg-[#040c0d] bg-main-gradient selection:bg-netflix-red/30">
            <Header />

            <main className="pt-32 pb-20">
                <MovieGrid
                    movies={filteredMovies}
                    isLoading={isLoading}
                    title={activeFilter === 'Home' ? 'Popular Selection' : activeFilter}
                />
            </main>

            <AnimatePresence>
                {selectedMovie && <FullScreenPlayer />}
            </AnimatePresence>

            <footer className="bg-black/40 backdrop-blur-md border-t border-white/5 py-12 mt-20">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-50 hover:opacity-100 transition-opacity">
                    <p className="text-gray-400 text-sm">© 2024 Netflix Cinema Prototype</p>
                    <div className="flex space-x-6 text-sm text-gray-500 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                        <a href="#" className="hover:text-white transition-colors">Help</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;