/**
 * =====================================================================
 * ГОЛОВНИЙ ФАЙЛ ДОДАТКУ (index.js)
 * =====================================================================
 *
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 *
 * 3.  Context Provider...
 * - Цей файл імпортує наш <MovieProvider> з 'MovieContext.js'.
 * - Він "обгортає" <App> у <MovieProvider>, щоб надати
 * всьому додатку доступ до глобального стану (state)
 * та функції (dispatch).
 *
 * 5.  Меню... 3 різних сторінки:
 * - Цей файл імпортує <BrowserRouter> з 'react-router-dom'.
 * - Він "обгортає" весь додаток, щоб увімкнути
 * роутинг (перехід між сторінками) скрізь.
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Глобальні стилі
import App from './App'; // Головний компонент-роутер

// ЗАВДАННЯ 3: Імпортуємо наш Provider
import { MovieProvider } from './MovieContext';
// ЗАВДАННЯ 5: Імпортуємо BrowserRouter
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        {/* ЗАВДАННЯ 5: Вмикаємо роутинг для всього додатку */}
        <BrowserRouter>
            {/* ЗАВДАННЯ 3: Надаємо глобальний стан всьому додатку */}
            <MovieProvider>
                <App />
            </MovieProvider>
        </BrowserRouter>
    </React.StrictMode>
);
