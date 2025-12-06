/**
 * =====================================================================
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 * =====================================================================
 *
 * 2.  Посторінкове відображення: Цей компонент створює
 * кнопки для навігації по сторінках (1, 2, 3...).
 */

import React from 'react';

// Компонент приймає:
// 'currentPage' - номер поточної сторінки
// 'totalPages' - загальна кількість сторінок
// 'onPageChange' - функція, яка викликається при натисканні на кнопку сторінки
function Pagination({ currentPage, totalPages, onPageChange }) {
    // Створюємо масив номерів сторінок (наприклад, [1, 2, 3])
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
    }

    return (
        <div className="pagination">
            {/* Рендеримо кнопку для кожного номера сторінки */}
            {pages.map((page) => (
                <button
                    key={page}
                    // ЗАВДАННЯ 2: Динамічно додаємо клас 'active'
                    // до поточної сторінки
                    className={page === currentPage ? 'active' : ''}
                    // При кліку викликаємо 'onPageChange' з номером сторінки
                    onClick={() => onPageChange(page)}
                >
                    {page}
                </button>
            ))}
        </div>
    );
}

export default Pagination;
