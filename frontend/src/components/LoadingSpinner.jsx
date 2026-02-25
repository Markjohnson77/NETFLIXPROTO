import React from 'react';

const LoadingSpinner = () => {
    return (
        <div className="flex items-center justify-center min-h-[200px]">
            <div className="relative">
                <div className="w-12 h-12 rounded-full border-4 border-netflix-light border-t-netflix-red animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3 h-3 bg-netflix-red rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

export default LoadingSpinner;