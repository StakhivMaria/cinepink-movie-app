const mongoose = require('mongoose');

// Створюємо схему (шаблон) для фільму
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true, // Обов'язкове поле
  },
  // Ми поки що зберігатимемо ID студії як рядок (наприклад, "s1"),
  // щоб це збігалося з логікою вашого фронтенду.
  studioId: {
    type: String,
    required: true,
  },
  // Масив ID акторів (наприклад, ["a1", "a2"])
  actorIds: {
    type: [String],
    default: [],
  },
  imageUrl: {
    type: String,
    required: true,
  },
  rating: {
    type: String,
    required: true,
  },
  review: {
    type: String,
    default: '', // Необов'язкове поле (пусте за замовчуванням)
  },
}, { timestamps: true }); // Автоматично додасть дату створення (createdAt)

// Експортуємо модель, щоб використовувати її в інших файлах
module.exports = mongoose.model('Movie', movieSchema);