import React, { useState, useEffect, useRef } from 'react';
import { Play, X, Plus, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMovies } from '../context/MovieContext';
import { motion, AnimatePresence } from 'framer-motion';

const FullScreenPlayer = () => {
    const { selectedMovie, exitFullscreen, isLoading } = useMovies();
    const [activeTab, setActiveTab] = useState('photos');
    const [isPlaying, setIsPlaying] = useState(false);

    if (!selectedMovie) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#040c0d] z-[60] overflow-y-auto scrollbar-hide"
        >
            {/* Hero Section */}
            <div className="relative h-[80vh] w-full">
                {/* Background Image / Video */}
                <div className="absolute inset-0">
                    <img
                        src={selectedMovie.poster}
                        alt={selectedMovie.name}
                        className="w-full h-full object-cover blur-[2px] opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040c0d] via-transparent to-[#040c0d]/80" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#040c0d] via-transparent to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className="relative h-full container mx-auto px-6 flex flex-col justify-center">
                    <motion.button
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        onClick={exitFullscreen}
                        className="absolute top-8 left-6 w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-all"
                    >
                        <X className="w-6 h-6 text-white" />
                    </motion.button>

                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-2xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full w-fit mb-4"
                        >
                            <span className="text-[10px] uppercase font-black tracking-[0.3em] text-white/70 italic-font">
                                Let the magic begin.
                            </span>
                        </motion.div>

                        {/* 3D Title with Sparkles */}
                        <div className="relative mb-6">
                            {/* Sparkles */}
                            <div className="absolute -top-10 -left-6 pointer-events-none">
                                <svg className="w-10 h-10 text-white fill-current animate-pulse shadow-glow opacity-80" viewBox="0 0 24 24">
                                    <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                                </svg>
                            </div>
                            <div className="absolute top-0 -right-4 pointer-events-none delay-300">
                                <svg className="w-6 h-6 text-white fill-current animate-pulse shadow-glow opacity-60" viewBox="0 0 24 24">
                                    <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                                </svg>
                            </div>
                            <h1 className="
                                text-6xl md:text-8xl font-black italic tracking-tighter uppercase
                                text-[#FF4B2B] relative z-10
                                [text-shadow:3px_3px_0_#2b2d42,_6px_6px_0_#2b2d42]
                            ">
                                {selectedMovie.name.split(' ')[0]}<span className="text-white ml-2">{selectedMovie.name.split(' ').slice(1).join(' ')}</span>
                            </h1>
                        </div>

                        <div className="flex items-center space-x-4 ml-1 mb-8">
                            <span className="text-lg font-bold text-gray-300">{selectedMovie.year}</span>
                            <span className="px-2 py-0.5 border border-white/30 rounded text-sm text-gray-300 font-bold uppercase">PG-13</span>
                            <span className="text-lg text-gray-300">Movie</span>
                            <span className="text-lg text-gray-300">2h 32m</span>
                        </div>

                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setIsPlaying(true)}
                                className="flex items-center space-x-3 bg-white text-black px-10 py-4 rounded-xl font-black hover:bg-gray-200 transition-all transform active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                            >
                                <Play className="w-6 h-6 fill-current" />
                                <span className="text-lg uppercase">Play Now</span>
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Movie Info & Details Section */}
            <div className="container mx-auto px-6 -mt-32 pb-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Left: Details */}
                    <div className="lg:col-span-8 pt-20">
                        <div className="flex flex-col md:flex-row gap-10">
                            {/* Vertical Poster */}
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="w-64 flex-shrink-0"
                            >
                                <img
                                    src={selectedMovie.poster}
                                    alt={selectedMovie.name}
                                    className="w-full rounded-2xl shadow-2xl border border-white/10"
                                />
                            </motion.div>

                            {/* Details List */}
                            <div className="flex-grow space-y-8">
                                <div>
                                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">title:</p>
                                    <h3 className="text-3xl font-black text-[#FF4B2B] italic tracking-tighter uppercase [text-shadow:1px_1px_0_#2b2d42]">
                                        {selectedMovie.name}
                                    </h3>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">casts:</p>
                                    <h3 className="text-xl text-white opacity-80 leading-relaxed font-medium">{selectedMovie.cast}</h3>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">creator:</p>
                                    <h3 className="text-xl text-white opacity-80 font-medium">{selectedMovie.creator}</h3>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2">genre:</p>
                                    <div className="flex flex-wrap gap-3">
                                        {selectedMovie.genres?.map(genre => (
                                            <span key={genre} className="glass px-4 py-1.5 rounded-full text-sm font-bold text-white/90">
                                                {genre}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Video Player Modal */}
            <AnimatePresence>
                {isPlaying && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
                    >
                        <button
                            onClick={() => setIsPlaying(false)}
                            className="absolute top-8 right-8 text-white hover:text-gray-400 z-10"
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <video
                            src={selectedMovie.streamUrl}
                            controls
                            autoPlay
                            className="w-full max-h-screen"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default FullScreenPlayer;
