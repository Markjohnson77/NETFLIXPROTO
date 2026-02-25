import React, { createContext, useContext, useReducer, useCallback } from 'react';
import axios from 'axios';

// Initial state
const initialState = {
    movies: [],
    selectedMovie: null,
    isLoading: false,
    error: null,
    isFullScreen: false,
    activeFilter: 'Home'
};

// Action types
const ACTION_TYPES = {
    FETCH_MOVIES_START: 'FETCH_MOVIES_START',
    FETCH_MOVIES_SUCCESS: 'FETCH_MOVIES_SUCCESS',
    FETCH_MOVIES_ERROR: 'FETCH_MOVIES_ERROR',
    SELECT_MOVIE: 'SELECT_MOVIE',
    PLAY_MOVIE_START: 'PLAY_MOVIE_START',
    PLAY_MOVIE_SUCCESS: 'PLAY_MOVIE_SUCCESS',
    PLAY_MOVIE_ERROR: 'PLAY_MOVIE_ERROR',
    EXIT_FULLSCREEN: 'EXIT_FULLSCREEN',
    UPDATE_MOVIE_STATUS: 'UPDATE_MOVIE_STATUS',
    SET_ACTIVE_FILTER: 'SET_ACTIVE_FILTER'
};

// Reducer
const movieReducer = (state, action) => {
    switch (action.type) {
        case ACTION_TYPES.FETCH_MOVIES_START:
            return { ...state, isLoading: true, error: null };

        case ACTION_TYPES.FETCH_MOVIES_SUCCESS:
            return { ...state, isLoading: false, movies: action.payload };

        case ACTION_TYPES.FETCH_MOVIES_ERROR:
            return { ...state, isLoading: false, error: action.payload };

        case ACTION_TYPES.SELECT_MOVIE:
            return { ...state, selectedMovie: action.payload, isFullScreen: true };

        case ACTION_TYPES.PLAY_MOVIE_START:
            return {
                ...state,
                isLoading: true,
                movies: state.movies.map(movie =>
                    movie.id === action.payload
                        ? { ...movie, status: 'loading' }
                        : movie
                )
            };

        case ACTION_TYPES.PLAY_MOVIE_SUCCESS:
            return {
                ...state,
                isLoading: false,
                movies: state.movies.map(movie =>
                    movie.id === action.payload
                        ? { ...movie, status: 'playing' }
                        : movie
                )
            };

        case ACTION_TYPES.PLAY_MOVIE_ERROR:
            return {
                ...state,
                isLoading: false,
                movies: state.movies.map(movie =>
                    movie.id === action.payload
                        ? { ...movie, status: 'idle' }
                        : movie
                )
            };

        case ACTION_TYPES.EXIT_FULLSCREEN:
            return {
                ...state,
                isFullScreen: false,
                selectedMovie: null,
                movies: state.movies.map(movie => ({ ...movie, status: 'idle' }))
            };

        case ACTION_TYPES.UPDATE_MOVIE_STATUS:
            return {
                ...state,
                movies: state.movies.map(movie =>
                    movie.id === action.payload.movieId
                        ? { ...movie, status: action.payload.status }
                        : movie
                )
            };

        case ACTION_TYPES.SET_ACTIVE_FILTER:
            return { ...state, activeFilter: action.payload };

        default:
            return state;
    }
};

// Create context
const MovieContext = createContext();

// Provider component
export const MovieProvider = ({ children }) => {
    const [state, dispatch] = useReducer(movieReducer, initialState);

    const API_BASE_URL = 'http://localhost:5000';

    // Fetch all movies
    const fetchMovies = useCallback(async () => {
        dispatch({ type: ACTION_TYPES.FETCH_MOVIES_START });
        try {
            const response = await axios.get(`${API_BASE_URL}/movies`);
            dispatch({ type: ACTION_TYPES.FETCH_MOVIES_SUCCESS, payload: response.data });
        } catch (error) {
            dispatch({ type: ACTION_TYPES.FETCH_MOVIES_ERROR, payload: error.message });
        }
    }, []);

    // Play movie
    const playMovie = async (movieId) => {
        dispatch({ type: ACTION_TYPES.PLAY_MOVIE_START, payload: movieId });

        try {
            const response = await axios.post(`${API_BASE_URL}/play/${movieId}`);

            if (response.status === 200) {
                dispatch({ type: ACTION_TYPES.PLAY_MOVIE_SUCCESS, payload: movieId });
                // Find and select the movie for fullscreen
                const movie = state.movies.find(m => m.id === movieId);
                dispatch({ type: ACTION_TYPES.SELECT_MOVIE, payload: movie });
            }
        } catch (error) {
            dispatch({ type: ACTION_TYPES.PLAY_MOVIE_ERROR, payload: movieId });
            console.error('Failed to play movie:', error);
        }
    };

    // Exit fullscreen
    const exitFullscreen = () => {
        dispatch({ type: ACTION_TYPES.EXIT_FULLSCREEN });
    };

    // Update movie status (for hover preview)
    const updateMovieStatus = (movieId, status) => {
        dispatch({
            type: ACTION_TYPES.UPDATE_MOVIE_STATUS,
            payload: { movieId, status }
        });
    };

    const setActiveFilter = (filter) => {
        dispatch({ type: ACTION_TYPES.SET_ACTIVE_FILTER, payload: filter });
    };

    return (
        <MovieContext.Provider value={{
            ...state,
            fetchMovies,
            playMovie,
            exitFullscreen,
            updateMovieStatus,
            setActiveFilter
        }}>
            {children}
        </MovieContext.Provider>
    );
};

// Custom hook for using the context
export const useMovies = () => {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error('useMovies must be used within a MovieProvider');
    }
    return context;
};