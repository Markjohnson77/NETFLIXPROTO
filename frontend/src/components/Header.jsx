import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronDown, Home, PlayCircle, Library, Settings, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMovies } from '../context/MovieContext';

const Header = () => {
    const { activeFilter, setActiveFilter, exitFullscreen } = useMovies();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isSearchActive, setIsSearchActive] = useState(false);

    const navItems = [
        { name: 'Home', icon: Home },
        { name: 'Movies', icon: PlayCircle },
        { name: 'Series', icon: TrendingUp },
        { name: 'Library', icon: Library },
        { name: 'Settings', icon: Settings }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (tabName) => {
        setActiveFilter(tabName);
        exitFullscreen();
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pointer-events-none">
            {/* Main Header Container */}
            <div className={`
                flex items-center justify-between w-full max-w-[1400px] mt-4 px-8 
                transition-all duration-700 pointer-events-auto
                ${isScrolled ? 'mt-2 h-14' : 'mt-6 h-20'}
            `}>

                {/* Logo Section */}
                <div className={`flex items-center transition-all duration-500 ${isScrolled ? 'scale-75' : 'scale-100'}`}>
                    <div className="relative group/logo cursor-pointer flex items-center justify-center">
                        {/* Sparkles */}
                        <div className="absolute -top-4 -left-4 pointer-events-none opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500">
                            <svg className="w-6 h-6 text-white fill-current animate-pulse" viewBox="0 0 24 24">
                                <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                            </svg>
                        </div>
                        <div className="absolute -bottom-4 -right-4 pointer-events-none opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500 delay-75">
                            <svg className="w-4 h-4 text-white fill-current animate-pulse" viewBox="0 0 24 24">
                                <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                            </svg>
                        </div>
                        <div className="absolute top-0 right-[-20%] pointer-events-none opacity-0 group-hover/logo:opacity-100 transition-opacity duration-500 delay-150">
                            <svg className="w-5 h-5 text-white fill-current animate-pulse" viewBox="0 0 24 24">
                                <path d="M12 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" />
                            </svg>
                        </div>

                        {/* 3D Impact Typography */}
                        <h1 className="
                            text-[32px] leading-tight font-black italic tracking-tighter uppercase
                            text-[#FF4B2B] relative z-10
                            transition-all duration-300 transform group-hover/logo:-translate-y-1 group-hover/logo:scale-105
                            [text-shadow:2px_2px_0_#2b2d42,_4px_4px_0_#2b2d42]
                            group-hover/logo:[text-shadow:2px_2px_0_#4834d4,_4px_4px_0_#4834d4,_6px_6px_0_#4834d4,_8px_8px_20px_rgba(72,52,212,0.6)]
                        ">
                            MARK<span className="text-[#F9F9F9] group-hover/logo:text-[#FF4B2B] transition-colors duration-300">FLIX</span>
                        </h1>
                    </div>
                </div>

                {/* The "Blob" Navigation Bar */}
                <nav className={`
                    absolute left-1/2 -translate-x-1/2 flex items-center 
                    bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-2 py-1.5
                    shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-700
                    ${isScrolled ? 'scale-90 opacity-90' : 'scale-100 opacity-100'}
                `}>
                    <div className="relative flex items-center space-x-1">
                        {navItems.map((item) => {
                            const isActive = activeFilter === item.name;
                            const Icon = item.icon;

                            return (
                                <button
                                    key={item.name}
                                    onClick={() => handleNavClick(item.name)}
                                    className={`
                                        relative z-10 flex items-center justify-center p-3 rounded-full 
                                        transition-all duration-500 min-w-[44px]
                                        ${isActive ? 'text-black' : 'text-gray-400 hover:text-white'}
                                        ${!isScrolled ? 'px-4 space-x-2' : 'px-3 space-x-0'}
                                    `}
                                >
                                    <Icon className={`w-5 h-5 transition-transform duration-500 ${isActive ? 'scale-110' : 'scale-100'}`} />

                                    <AnimatePresence mode="popLayout">
                                        {!isScrolled && (
                                            <motion.span
                                                initial={{ opacity: 0, width: 0, x: -10 }}
                                                animate={{ opacity: 1, width: 'auto', x: 0 }}
                                                exit={{ opacity: 0, width: 0, x: -10 }}
                                                className="text-xs font-bold whitespace-nowrap overflow-hidden"
                                            >
                                                {item.name}
                                            </motion.span>
                                        )}
                                    </AnimatePresence>

                                    {isActive && (
                                        <motion.div
                                            layoutId="blob"
                                            className="absolute inset-0 bg-white rounded-full -z-10 shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                                            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                        />
                                    )}

                                    {/* Curved "Dip" effect imitation via pseudo-elements or just clean white circle */}
                                </button>
                            );
                        })}
                    </div>
                </nav>

                {/* Right Actions */}
                <div className={`flex items-center space-x-4 transition-all duration-500 ${isScrolled ? 'scale-90' : 'scale-100'}`}>
                    <div className={`
                        flex items-center glass rounded-full border border-white/10 px-3 py-1.5
                        transition-all duration-500 overflow-hidden
                        ${isSearchActive ? 'w-64 border-white/30' : 'w-10 border-transparent'}
                    `}>
                        <Search
                            className="w-4 h-4 text-gray-400 cursor-pointer min-w-[16px]"
                            onClick={() => setIsSearchActive(!isSearchActive)}
                        />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full text-white placeholder-gray-500"
                            onFocus={() => setIsSearchActive(true)}
                        />
                    </div>

                    <button className="text-white hover:text-gray-300 transition-colors relative p-2 rounded-full glass border border-white/5">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-netflix-red rounded-full shadow-[0_0_10px_rgba(229,9,20,0.8)]" />
                    </button>

                    <div className="flex items-center space-x-2 cursor-pointer group">
                        <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-transparent group-hover:border-netflix-red transition-all shadow-lg">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                alt="User Avatar"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Fade Gradient */}
            <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/80 to-transparent -z-10 transition-opacity duration-500 ${isScrolled ? 'opacity-100' : 'opacity-60'}`} />
        </header>
    );
};

export default Header;
