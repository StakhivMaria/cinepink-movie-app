/**
 * =====================================================================
 * ГОЛОВНИЙ КОМПОНЕНТ-РОУТЕР (App.js)
 * =====================================================================
 *
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 *
 * 5.  Меню... 3 різних сторінки:
 * - Цей файл є "головним роутером" програми.
 * - Він імпортує компонент <Navigation> (меню).
 * - Він імпортує 3 сторінки: HomePage, MoviesPage, PicksPage.
 * - Він використовує <Routes> та <Route> з 'react-router-dom'
 * для налаштування переходів між цими сторінками.
 *
 * 11. (Бажано) Унікальна тематика:
 * - Цей файл рендерить головний <div className="App">,
 * який слугує "оболонкою" для всього стилізованого
 * додатку "CinePink".
 */

import React from 'react';
// ЗАВДАННЯ 5: Імпортуємо компоненти для роутингу
import { Routes, Route } from 'react-router-dom';

// ЗАВДАННЯ 5: Імпортуємо меню
import Navigation from './components/Navigation';
// ЗАВДАННЯ 5: Імпортуємо всі 3 сторінки
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import PicksPage from './pages/PicksPage';

// ЗАВДАННЯ 11: Імпортуємо головний файл стилів
import './App.css';

function App() {
    return (
        // ЗАВДАННЯ 11: Головний контейнер програми
        <div className="App">
            {/* ЗАВДАННЯ 5: Рендеримо меню (воно буде на всіх сторінках) */}
            <Navigation />

            {/* 'main' - це контейнер для основного контенту сторінки */}
            <main className="content">
                {/*
         * ЗАВДАННЯ 5: <Routes> працює як "перемикач",
         * який рендерить одну зі сторінок нижче
         * залежно від поточної URL-адреси.
         */}
                <Routes>
                    {/* Маршрут 1: Головна сторінка */}
                    <Route path="/" element={<HomePage />} />
                    {/* Маршрут 2: Сторінка з фільмами (CRUD) */}
                    <Route path="/movies" element={<MoviesPage />} />
                    {/* Маршрут 3: Сторінка "Добірки" */}
                    <Route path="/picks" element={<PicksPage />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
