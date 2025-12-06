const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 1. Імпортуємо файл з нашими маршрутами
const movieRoutes = require('./routes/movies');

// Створюємо додаток Express
const app = express();

// --- Middleware ---
app.use(express.json()); // Дозволяє читати JSON з тіла запиту
app.use(cors()); // Дозволяє запити з інших доменів (нашого React)

// --- Реєстрація маршрутів ---
// Всі запити, що починаються з '/api/movies', будуть оброблятися у movieRoutes
app.use('/api/movies', movieRoutes);

// --- Підключення до MongoDB ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully!'))
  .catch((err) => console.error('❌ MongoDB Connection Error:', err));

// --- Базовий маршрут для перевірки ---
app.get('/', (req, res) => {
  res.send('CinePink Server is Running! 🚀');
});

// --- Запуск сервера ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});