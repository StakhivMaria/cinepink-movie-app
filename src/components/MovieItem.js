/**
 * =====================================================================
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 * =====================================================================
 *
 * 1.  CRUD (Read, Update, Delete): Цей компонент відображає
 * один елемент (Read) та містить кнопки для "U" (Update)
 * та "D" (Delete).
 * 1.  Зв'язки M:1 та M:M: Відображає пов'язані дані
 * (назву Студії та список Акторів).
 * 6.  Оновлення фотографії: Відображає 'imageUrl' з сутності.
 * 8.  Акордеон: Використовує компонент <Accordion> для
 * відображення списку акторів.
 *
 * (Також реалізовано додатковий функціонал: відображення
 * рейтингу та відгуку).
 */

import React from 'react';
// 1. Імпортуємо наш компонент "Акордеон" (для ЗАВДАННЯ 8)
import Accordion from './Accordion';

// Компонент приймає:
// 'movie' - об'єкт головної сутності (Кінофільм)
// 'studio' - об'єкт пов'язаної сутності (Кінокомпанія, M:1)
// 'actors' - масив пов'язаних сутностей (Актори, M:M)
// 'onEdit' - функція, що викликається кнопкою "Редагувати" (ЗАВДАННЯ 1: Update)
// 'onDelete' - функція, що викликається кнопкою "Видалити" (ЗАВДАННЯ 1: Delete)
function MovieItem({ movie, studio, actors, onEdit, onDelete }) {
    // Заглушка, якщо фотографія відсутня
    const placeholderImage =
        'https://via.placeholder.com/100/CCCCCC/FFFFFF?Text=No+Image';

    return (
        // 'movie-item' - це одна картка фільму (ЗАВДАННЯ 1: Read)
        <div className="movie-item">
            {/*
       * Блок для фотографії
       * ЗАВДАННЯ 6: Оновлення фотографії (відображення 'imageUrl')
       */}
            <div className="movie-item-image">
                <img src={movie.imageUrl || placeholderImage} alt={movie.title} />
            </div>

            <div className="movie-details">
                <h4>{movie.title}</h4>
                <p>
                    {/* Відображення зв'язку M:1 (Кінокомпанія) */}
                    <strong>Студія:</strong> {studio?.name || 'Невідомо'}
                </p>

                {/* Відображення даних з Radio button */}
                <p>
                    <strong>Рейтинг:</strong> {movie.rating || 'N/A'}
                </p>

                {/* Відображення додаткового поля "Відгук" (якщо воно є) */}
                {movie.review && (
                    <p className="movie-review">
                        <strong>Відгук:</strong> <em>"{movie.review}"</em>
                    </p>
                )}

                {/*
         * ЗАВДАННЯ 8: Реалізація акордеону
         * Ми обгортаємо список акторів в <Accordion>,
         * передаючи йому 'title' та 'children' (сам список).
         * Це також відображає зв'язок M:M (Актори).
         */}
                <Accordion title="Список акторів">
                    <p>
                        {actors.length > 0
                            ? actors.map((a) => a.name).join(', ')
                            : 'Немає даних'}
                    </p>
                </Accordion>
            </div>

            {/*
       * Блок кнопок
       * ЗАВДАННЯ 1: CRUD (кнопки для Update та Delete)
       */}
            <div className="movie-actions">
                {/* Кнопка "Редагувати" викликає 'onEdit' з повним об'єктом фільму */}
                <button onClick={() => onEdit(movie)}>Редагувати</button>
                {/* Кнопка "Видалити" викликає 'onDelete' з ID фільму */}
                <button onClick={() => onDelete(movie.id)}>Видалити</button>
            </div>
        </div>
    );
}

export default MovieItem;
