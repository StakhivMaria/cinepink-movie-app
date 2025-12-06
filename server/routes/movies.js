const express = require('express');
const router = express.Router();

// Імпортуємо функції з нашого Контролера (які ми написали на минулому кроці)
const {
  getAllMovies,
  createMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');

// --- Визначаємо маршрути ---

// GET /api/movies (Отримати всі)
router.get('/', getAllMovies);

// POST /api/movies (Створити новий)
router.post('/', createMovie);

// PATCH /api/movies/:id (Оновити конкретний фільм за ID)
// :id - це динамічний параметр
router.patch('/:id', updateMovie);

// DELETE /api/movies/:id (Видалити конкретний фільм)
router.delete('/:id', deleteMovie);

// Експортуємо маршрути, щоб підключити їх до головного сервера
module.exports = router;