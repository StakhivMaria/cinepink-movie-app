import React, { createContext, useReducer, useEffect } from 'react';
// Ми все ще імпортуємо actors/studios з файлу (поки що),
// але movies тепер будемо брати з сервера!
import {
  actors as initialActors,
  studios as initialStudios,
} from './data';

const initialState = {
  movies: [], // <-- ТЕПЕР ТУТ ПУСТО (чекаємо даних з сервера)
  editingMovie: null,
  actors: initialActors,
  studios: initialStudios,
};

export const ACTIONS = {
  SET_MOVIES: 'SET_MOVIES', // <-- НОВА ДІЯ для завантаження списку
  ADD_MOVIE: 'ADD_MOVIE',
  DELETE_MOVIE: 'DELETE_MOVIE',
  SET_EDIT_MOVIE: 'SET_EDIT_MOVIE',
  UPDATE_MOVIE: 'UPDATE_MOVIE',
  CANCEL_EDIT: 'CANCEL_EDIT',
  ADD_ACTOR: 'ADD_ACTOR',
  ADD_STUDIO: 'ADD_STUDIO',
};

const movieReducer = (state, action) => {
  switch (action.type) {
    // --- НОВИЙ КЕЙС: Записати список фільмів у стан ---
    case ACTIONS.SET_MOVIES:
      return {
        ...state,
        movies: action.payload, // payload - це масив з бази даних
      };

    case ACTIONS.ADD_MOVIE:
      return {
        ...state,
        movies: [action.payload, ...state.movies],
      };

    case ACTIONS.DELETE_MOVIE:
      return {
        ...state,
        // У MongoDB ID називається '_id', а не 'id'.
        // Тому ми перевіряємо обидва варіанти для сумісності.
        movies: state.movies.filter(
          (movie) => (movie._id || movie.id) !== action.payload
        ),
      };

    case ACTIONS.SET_EDIT_MOVIE:
      return {
        ...state,
        editingMovie: action.payload,
      };

    case ACTIONS.UPDATE_MOVIE:
      const updatedMovie = action.payload;
      return {
        ...state,
        movies: state.movies.map((movie) =>
          // Перевірка на _id (MongoDB) або id (локальний)
          (movie._id || movie.id) === (updatedMovie._id || updatedMovie.id)
            ? updatedMovie
            : movie
        ),
        editingMovie: null,
      };

    case ACTIONS.CANCEL_EDIT:
      return {
        ...state,
        editingMovie: null,
      };

    case ACTIONS.ADD_ACTOR:
      return {
        ...state,
        actors: [...state.actors, action.payload],
      };

    case ACTIONS.ADD_STUDIO:
      return {
        ...state,
        studios: [...state.studios, action.payload],
      };

    default:
      return state;
  }
};

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  // --- МАГІЯ ТУТ: Завантаження даних при старті ---
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        // Робимо запит на ваш локальний сервер
        const response = await fetch('http://localhost:5000/api/movies');
        const data = await response.json();
        
        // Відправляємо отримані дані у Reducer
        dispatch({ type: ACTIONS.SET_MOVIES, payload: data });
      } catch (error) {
        console.error('Помилка завантаження фільмів:', error);
      }
    };

    fetchMovies();
  }, []); // [] означає "виконати один раз при запуску"

  return (
    <MovieContext.Provider value={{ state, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
};