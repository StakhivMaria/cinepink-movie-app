/**
 * =====================================================================
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 * =====================================================================
 *
 * 2.  Пошук за іменем: Цей компонент створює поле <input>
 * для пошуку (фільтрації) фільмів за назвою.
 */

import React from 'react';

// Компонент приймає:
// 'searchTerm' - поточне значення тексту в полі пошуку
// 'onSearchChange' - функція, яка викликається при кожній зміні тексту
function SearchBar({ searchTerm, onSearchChange }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Пошук за назвою..."
                // 'value' прив'язує поле до стану з 'MoviesPage.js'
                value={searchTerm}
                // 'onChange' викликає 'onSearchChange' при кожному
                // натисканні клавіші, передаючи новий текст
                onChange={(e) => onSearchChange(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
