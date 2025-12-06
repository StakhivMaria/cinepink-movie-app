/**
 * =====================================================================
 * ГОЛОВНА СТОРІНКА З ПІДКЛЮЧЕННЯМ ДО СЕРВЕРА
 * =====================================================================
 *
 * Основні зміни тут у функціях 'handleFormSubmit' та 'handleDelete'.
 * Тепер вони використовують 'fetch' для відправки даних на порт 5000.
 */

import React, { useState, useMemo, useContext } from 'react';
import { MovieContext, ACTIONS } from '../MovieContext';
import MovieList from '../components/MovieList';
import DraggableModal from '../components/DraggableModal';
import MovieForm from '../components/MovieForm';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import '../App.css';

const ITEMS_PER_PAGE = 3;

function MoviesPage() {
  // === Стан ===
  const { state, dispatch } = useContext(MovieContext);
  const { movies, editingMovie, actors, studios } = state;

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // === ОБРОБНИКИ (ТЕПЕР ВОНИ ASYNC - АСИНХРОННІ) ===

  // 1. Створення або Оновлення фільму
  const handleFormSubmit = async (movieData) => {
    // ЯКЩО РЕДАГУЄМО (Update)
    if (editingMovie) {
      try {
        // ID у MongoDB зберігається як '_id', але ми перевіряємо і 'id'
        const id = editingMovie._id || editingMovie.id;

        // КРОК 1: Стукаємо на сервер (PATCH запит)
        const response = await fetch(`http://localhost:5000/api/movies/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(movieData),
        });

        // КРОК 2: Отримуємо оновлений фільм від сервера
        const updatedMovieFromServer = await response.json();

        // КРОК 3: Оновлюємо картинку на екрані (dispatch)
        dispatch({
          type: ACTIONS.UPDATE_MOVIE,
          payload: updatedMovieFromServer,
        });
      } catch (error) {
        console.error('Помилка оновлення:', error);
        alert('Не вдалося оновити фільм. Перевірте, чи запущено сервер (порт 5000).');
      }
    }
    // ЯКЩО СТВОРЮЄМО (Create)
    else {
      try {
        // КРОК 1: Стукаємо на сервер (POST запит)
        const response = await fetch('http://localhost:5000/api/movies', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(movieData),
        });

        // КРОК 2: Отримуємо щойно створений фільм (вже з ID від бази даних!)
        const newMovieFromServer = await response.json();

        // КРОК 3: Додаємо його на екран (dispatch)
        dispatch({ type: ACTIONS.ADD_MOVIE, payload: newMovieFromServer });
      } catch (error) {
        console.error('Помилка створення:', error);
        alert('Не вдалося створити фільм. Перевірте, чи запущено сервер (порт 5000).');
      }
    }
    // Закриваємо модальне вікно
    setIsModalOpen(false);
  };

  // 2. Видалення фільму
  const handleDelete = async (movieId) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей фільм?')) {
      try {
        // КРОК 1: Кажемо серверу видалити цей ID (DELETE запит)
        await fetch(`http://localhost:5000/api/movies/${movieId}`, {
          method: 'DELETE',
        });

        // КРОК 2: Якщо сервер не видав помилки, видаляємо з екрану
        dispatch({ type: ACTIONS.DELETE_MOVIE, payload: movieId });
      } catch (error) {
        console.error('Помилка видалення:', error);
        alert('Не вдалося видалити. Можливо, сервер не відповідає.');
      }
    }
  };

  // --- Решта функцій без змін ---

  const handleEdit = (movie) => {
    dispatch({ type: ACTIONS.SET_EDIT_MOVIE, payload: movie });
    setIsModalOpen(true);
  };

  const handleOpenAddModal = () => {
    dispatch({ type: ACTIONS.CANCEL_EDIT });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    dispatch({ type: ACTIONS.CANCEL_EDIT });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  // --- Логіка фільтрації ---
  const filteredMovies = useMemo(() => {
    // Додали перевірку 'movies || []', щоб не було помилки, якщо дані ще не завантажились
    return (movies || []).filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [movies, searchTerm]);

  const paginatedMovies = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredMovies.slice(startIndex, endIndex);
  }, [filteredMovies, currentPage]);

  const totalPages = Math.ceil(filteredMovies.length / ITEMS_PER_PAGE);

  // === JSX ===
  return (
    <>
      <div className="page-header">
        <h1>Моя Бібліотека Фільмів</h1>
        <button onClick={handleOpenAddModal} className="add-movie-btn">
          + Додати новий фільм
        </button>
      </div>

      <div className="instructions-box">
        <h4>👋 Ласкаво просимо!</h4>
        <p>Це ваш особистий менеджер фільмів. Дані зберігаються в хмарі MongoDB!</p>
        <ul>
          <li>
            <b>Додати:</b> Натисніть кнопку <b>"+ Додати новий фільм"</b>.
          </li>
          <li>
            <b>Редагувати:</b> Натисніть <b>"Редагувати"</b> на картці.
          </li>
          <li>
            <b>Дані:</b> Всі зміни зберігаються автоматично.
          </li>
        </ul>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
      />

      <MovieList
        movies={paginatedMovies}
        studios={studios}
        actors={actors}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      <DraggableModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingMovie ? 'Редагувати фільм' : 'Додати новий фільм'}
      >
        <MovieForm
          key={editingMovie ? (editingMovie._id || editingMovie.id) : 'create-form'}
          onSubmit={handleFormSubmit}
          studios={studios}
          actors={actors}
          initialData={editingMovie}
          onCancel={handleCloseModal}
        />
      </DraggableModal>
    </>
  );
}

export default MoviesPage;