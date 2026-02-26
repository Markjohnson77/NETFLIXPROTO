import React from 'react';
import MovieCard from './MovieCard';
import LoadingSpinner from './LoadingSpinner';
import { motion } from 'framer-motion';
import { Home, PlayCircle, Settings } from 'lucide-react';

const MovieGrid = ({ movies, isLoading, title = "Popular Selection" }) => {
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!movies || movies.length === 0) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter mb-4">No content found</h2>
                <p className="text-gray-500 max-w-md mx-auto">
                    We couldn't load any movies. Please make sure the backend server is running on port 5000.
                </p>
                <div className="mt-10">
                    <button 
                        onClick={() => window.location.reload()}
                        className="bg-[#FF4B2B] text-white font-black uppercase py-4 px-8 rounded-xl hover:shadow-[0_0_20px_rgba(255,75,43,0.4)] transition-all text-sm tracking-widest"
                    >
                        Try Refreshing
                    </button>
                </div>
            </div>
        );
    }

    const titleParts = title.split(' ');

    return (
        <div className="container mx-auto px-6">
            {title === 'Settings' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10">

                    {/* Left Panel: Profile Quick View */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="glass-dark p-8 rounded-3xl border border-white/10 flex flex-col items-center text-center">
                            <div className="relative mb-6">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#FF4B2B]/20 p-1">
                                    <img
                                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
                                        alt="Roland Donald"
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                </div>
                                <button className="absolute bottom-1 right-1 bg-[#FF4B2B] p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
                                    <Settings className="w-4 h-4 text-white" />
                                </button>
                            </div>
                            <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Roland Donald</h2>
                            <p className="text-[#FF4B2B] text-xs font-bold uppercase tracking-widest mt-1 opacity-80">Premium Member</p>

                            <div className="w-full mt-10 space-y-2">
                                <button className="w-full flex items-center space-x-4 bg-white/10 p-4 rounded-2xl text-white font-bold border border-white/20 transition-all">
                                    <div className="w-8 h-8 bg-[#FF4B2B] rounded-lg flex items-center justify-center">
                                        <Home className="w-4 h-4" />
                                    </div>
                                    <span>Personal Information</span>
                                </button>
                                <button className="w-full flex items-center space-x-4 hover:bg-white/5 p-4 rounded-2xl text-gray-400 font-bold transition-all group">
                                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-white/10">
                                        <PlayCircle className="w-4 h-4" />
                                    </div>
                                    <span>Login & Password</span>
                                </button>
                                <button className="w-full flex items-center space-x-4 hover:bg-netflix-red/10 p-4 rounded-2xl text-gray-500 font-bold transition-all group">
                                    <div className="w-8 h-8 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-netflix-red/20">
                                        <Settings className="w-4 h-4" />
                                    </div>
                                    <span>Log Out</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Personal Information Form */}
                    <div className="lg:col-span-8">
                        <div className="glass-dark p-10 rounded-3xl border border-white/10">
                            <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase mb-8">Personal <span className="text-[#FF4B2B]">Information</span></h3>

                            <div className="space-y-8">
                                {/* Gender Selection */}
                                <div className="flex items-center space-x-10">
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <div className="w-5 h-5 rounded-full border-2 border-[#FF4B2B] flex items-center justify-center">
                                            <div className="w-2.5 h-2.5 bg-[#FF4B2B] rounded-full shadow-[0_0_10px_#FF4B2B]"></div>
                                        </div>
                                        <span className="text-white font-bold text-sm group-hover:text-[#FF4B2B] transition-colors">Male</span>
                                    </label>
                                    <label className="flex items-center space-x-3 cursor-pointer group">
                                        <div className="w-5 h-5 rounded-full border-2 border-white/20 flex items-center justify-center"></div>
                                        <span className="text-gray-400 font-bold text-sm group-hover:text-white transition-colors">Female</span>
                                    </label>
                                </div>

                                {/* Form Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-1">First Name</label>
                                        <input type="text" defaultValue="Roland" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:border-[#FF4B2B]/50 transition-colors outline-none" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-1">Last Name</label>
                                        <input type="text" defaultValue="Donald" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:border-[#FF4B2B]/50 transition-colors outline-none" />
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest ml-1">Email</label>
                                        <div className="relative">
                                            <input type="email" defaultValue="rolandDonald@mail.com" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:border-[#FF4B2B]/50 transition-colors outline-none pr-24" />
                                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1 text-green-400 font-bold text-[10px] uppercase border border-green-400/20 px-2 py-0.5 rounded-md bg-green-400/5">
                                                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                                                <span>Verified</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center space-x-4 pt-6">
                                    <button className="flex-1 border border-[#FF4B2B] text-[#FF4B2B] font-black uppercase py-4 rounded-xl hover:bg-[#FF4B2B]/5 transition-all text-sm tracking-widest">
                                        Discard Changes
                                    </button>
                                    <button className="flex-1 bg-[#FF4B2B] text-white font-black uppercase py-4 rounded-xl hover:shadow-[0_0_20px_rgba(255,75,43,0.4)] transition-all text-sm tracking-widest">
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : title === 'Library' ? (
                <div className="space-y-20">
                    <section>
                        <h1 className="text-xl md:text-2xl font-black italic tracking-tighter uppercase text-[#FF4B2B] [text-shadow:2px_2px_0_#2b2d42,_4px_4px_0_#2b2d42] mb-10">
                            My <span className="text-white">List</span>
                        </h1>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                            {movies.slice(0, 4).map((movie, idx) => (
                                <motion.div key={`mylist-${movie.id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
                                    <MovieCard movie={movie} />
                                </motion.div>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h1 className="text-xl md:text-2xl font-black italic tracking-tighter uppercase text-[#FF4B2B] [text-shadow:2px_2px_0_#2b2d42,_4px_4px_0_#2b2d42] mb-10">
                            Watched <span className="text-white">Recently</span>
                        </h1>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
                            {movies.slice(4).map((movie, idx) => (
                                <motion.div key={`watched-${movie.id}`} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
                                    <MovieCard movie={movie} />
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </div>
            ) : (
                <>
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <h1 className="
                                text-xl md:text-2xl font-black italic tracking-tighter uppercase
                                text-[#FF4B2B] [text-shadow:2px_2px_0_#2b2d42,_4px_4px_0_#2b2d42]
                            ">
                                {titleParts[0]} <span className="text-white">{titleParts.slice(1).join(' ')}</span>
                            </h1>
                        </div>
                        <div className="hidden md:flex items-center space-x-2 text-gray-500 text-sm font-bold">
                            <span className="text-white">All</span>
                            <span>•</span>
                            <span>Movies</span>
                            <span>•</span>
                            <span>Series</span>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
                    >
                        {movies.map((movie, idx) => (
                            <motion.div
                                key={movie.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <MovieCard movie={movie} />
                            </motion.div>
                        ))}
                    </motion.div>
                </>
            )}
        </div>
    );
};

export default MovieGrid;
