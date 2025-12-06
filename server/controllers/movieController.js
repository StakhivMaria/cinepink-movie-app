// 1. Імпортуємо нашу модель, щоб спілкуватися з базою даних
const Movie = require('../models/Movie');

// --- (R) READ: Отримати всі фільми ---
const getAllMovies = async (req, res) => {
  try {
    // .find() - це команда MongoDB "знайти все"
    // .sort({ createdAt: -1 }) - сортувати: найновіші зверху
    const movies = await Movie.find().sort({ createdAt: -1 });
    
    // Відправляємо список фільмів назад клієнту (React)
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// --- (C) CREATE: Додати новий фільм ---
const createMovie = async (req, res) => {
  // Дані приходять у 'req.body' (тіло запиту)
  const { title, studioId, actorIds, imageUrl, rating, review } = req.body;

  try {
    // Створюємо новий об'єкт фільму в пам'яті
    const newMovie = await Movie.create({
      title,
      studioId,
      actorIds,
      imageUrl,
      rating,
      review,
    });

    // Відправляємо створений фільм назад (із його новим унікальним _id)
    res.status(200).json(newMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// --- (U) UPDATE: Оновити фільм ---
const updateMovie = async (req, res) => {
  const { id } = req.params; // ID фільму беремо з адреси (URL)

  try {
    // Знаходимо фільм за _id і оновлюємо його
    // { new: true } означає "поверни мені вже оновлену версію"
    const updatedMovie = await Movie.findOneAndUpdate(
      { _id: id }, 
      { ...req.body }, 
      { new: true } 
    );

    if (!updatedMovie) {
      return res.status(404).json({ error: 'Фільм не знайдено' });
    }

    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// --- (D) DELETE: Видалити фільм ---
const deleteMovie = async (req, res) => {
  const { id } = req.params;

  try {
    // Знаходимо і видаляємо
    const deletedMovie = await Movie.findOneAndDelete({ _id: id });

    if (!deletedMovie) {
      return res.status(404).json({ error: 'Фільм не знайдено' });
    }

    res.status(200).json(deletedMovie);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Експортуємо функції, щоб використати їх у Маршрутах (Routes)
module.exports = {
  getAllMovies,
  createMovie,
  updateMovie,
  deleteMovie,
};