import React, { useRef, useEffect, useState } from 'react';
import { Play, Plus, Info } from 'lucide-react';
import { useMovies } from '../context/MovieContext';
import { motion, AnimatePresence } from 'framer-motion';

const MovieCard = ({ movie }) => {
    const { playMovie, updateMovieStatus, selectedMovie } = useMovies();
    const videoRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [imgError, setImgError] = useState(false);
    const hoverTimeoutRef = useRef(null);

    // Handle hover start
    const handleMouseEnter = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setIsHovered(true);
            updateMovieStatus(movie.id, 'playing');
        }, 400);
    };

    // Handle hover end
    const handleMouseLeave = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        setIsHovered(false);
        updateMovieStatus(movie.id, 'idle');
    };

    // Handle video playback
    useEffect(() => {
        if (isHovered && videoRef.current) {
            videoRef.current.play().catch(error => {
                console.log('Video autoplay failed:', error);
            });
        } else if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    }, [isHovered]);

    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    if (selectedMovie?.id === movie.id) return null;

    return (
        <div
            className="relative group cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => playMovie(movie.id)}
        >
            <motion.div
                layoutId={`card-${movie.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, zIndex: 50 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl bg-[#0a1a1b] border border-white/5 group-hover:border-white/20 transition-all duration-300"
            >
                {/* Poster Image or Fallback */}
                {imgError ? (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10">
                        <Info className="w-12 h-12 text-white/20 mb-2" />
                        <span className="text-[10px] text-gray-500 font-medium uppercase tracking-widest">{movie.name}</span>
                    </div>
                ) : (
                    <img
                        src={movie.poster}
                        alt={movie.name}
                        onError={() => setImgError(true)}
                        className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-110 blur-[2px] opacity-40' : 'scale-100 blur-0 opacity-100'
                            }`}
                    />
                )}

                {/* Preview Video */}
                <AnimatePresence>
                    {isHovered && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-10"
                        >
                            <video
                                ref={videoRef}
                                src={movie.streamUrl}
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Info Overlay with Dark Gradient */}
                <div className="absolute inset-x-0 bottom-0 p-4 z-20 bg-gradient-to-t from-black via-black/90 to-transparent translate-y-2 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors shadow-lg"
                            >
                                <Play className="w-4 h-4 text-black fill-current ml-0.5" />
                            </motion.button>
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors"
                            >
                                <Plus className="w-4 h-4 text-white" />
                            </motion.button>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.9 }}
                            className="w-8 h-8 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-colors"
                        >
                            <Info className="w-4 h-4 text-white" />
                        </motion.button>
                    </div>

                    {/* 3D Title with Sparkles */}
                    <div className="relative mb-2">
                        {/* Sparkles on Card Title */}
                        {isHovered && (
                            <>
                                <div className="absolute -top-3 -left-2 pointer-events-none">
                                    <svg className="w-4 h-4 text-white fill-current animate-pulse shadow-glow" viewBox="0 0 24 24">
                                        <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                                    </svg>
                                </div>
                                <div className="absolute -bottom-1 -right-2 pointer-events-none delay-100 uppercase tracking-tighter">
                                    <svg className="w-2.5 h-2.5 text-white fill-current animate-pulse shadow-glow" viewBox="0 0 24 24">
                                        <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                                    </svg>
                                </div>
                            </>
                        )}

                        <h3 className="
                            text-sm font-black italic uppercase tracking-tighter text-[#FF4B2B]
                            transition-all duration-300 drop-shadow-md
                            [text-shadow:1px_1px_0_#2b2d42,_2px_2px_0_#2b2d42]
                            group-hover:translate-x-1 group-hover:scale-105
                        ">
                            {movie.name.split(' ')[0]}<span className="text-white ml-0.5">{movie.name.split(' ').slice(1).join(' ')}</span>
                        </h3>
                    </div>

                    <div className="flex items-center space-x-2 text-[10px]">
                        <span className="text-green-400 font-bold">{Math.round((movie.rating || 0) * 10)}% Match</span>
                        <span className="text-gray-300 px-1 border border-white/20 rounded-sm bg-black/40">{movie.year || '2024'}</span>
                        <span className="text-gray-400 font-medium">TV-MA</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-2">
                        {movie.genres?.slice(0, 2).map(genre => (
                            <span key={genre} className="text-[10px] text-gray-400/80">• {genre}</span>
                        ))}
                    </div>
                </div>

                {/* Premium Glow Effect */}
                <div className="absolute -inset-px bg-gradient-to-r from-cinema-teal/40 to-netflix-red/30 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-700 -z-10" />
            </motion.div>
        </div>
    );
};

export default MovieCard;
