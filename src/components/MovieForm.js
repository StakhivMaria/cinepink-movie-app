/**
 * =====================================================================
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 * =====================================================================
 *
 * 1.  CRUD (Create, Update): Ця форма використовується для "C" та "U".
 * 1.  Зв'язки M:1 та M:M: Форма містить UI для зв'язування
 * (вибір Кінокомпанії та Акторів).
 * 3.  Context Provider / Reducer: Використовує 'dispatch' для
 * додавання нових Акторів та Студій у глобальний стан.
 * 6.  Оновлення фотографії: Містить поле 'imageUrl'.
 * 7.  Select (з пошуком), Checkbox, Radio: Всі три елементи
 * реалізовані тут.
 * 10. Валідація 5-ти полів: Містить логіку валідації та
 * відображення помилок.
 *
 * (Також реалізовано додатковий функціонал: відгук,
 * додавання акторів та студій "на льоту").
 */

import React, { useState, useEffect, useMemo, useContext } from 'react';
// Імпортуємо 'CreatableSelect' для ЗАВДАННЯ 7 (Select + пошук + створення)
import CreatableSelect from 'react-select/creatable';
// Імпортуємо наш Context (для ЗАВДАННЯ 3)
import { MovieContext, ACTIONS } from '../MovieContext';

// Опції для ЗАВДАННЯ 7 (Radio button)
const ratingOptions = ['G', 'PG', 'PG-13', 'R'];

// ---
// ЗАВДАННЯ 10: Реалізація мінімальної валідації для 5-ти полів
// ---
const validateForm = (formData) => {
    const errors = {};

    // 1. Валідація "Назви" (required + min length)
    if (!formData.title.trim()) {
        errors.title = "Назва є обов'язковою";
    } else if (formData.title.trim().length < 3) {
        errors.title = 'Назва має бути не менше 3 символів';
    }

    // 2. Валідація "URL Фотографії" (required)
    // (Також виконує ЗАВДАННЯ 6)
    if (!formData.imageUrl.trim()) {
        errors.imageUrl = "URL фотографії є обов'язковим";
    }

    // 3. Валідація "Кінокомпанії" (required)
    if (!formData.studioId) {
        errors.studioId = "Кінокомпанія є обов'язковою";
    }

    // 4. Валідація "Рейтингу" (required)
    if (!formData.rating) {
        errors.rating = "Рейтинг є обов'язковим";
    }

    // 5. Валідація "Акторів" (required, min 1)
    if (formData.actorIds.length === 0) {
        errors.actors = 'Оберіть хоча б одного актора';
    }

    return errors;
};
// --- Кінець блоку Валідації ---

function MovieForm({ onSubmit, studios, actors, initialData, onCancel }) {
    // --- Локальний стан для ВСІХ полів форми ---
    const [title, setTitle] = useState('');
    const [studioId, setStudioId] = useState('');
    const [selectedActorIds, setSelectedActorIds] = useState([]);
    const [imageUrl, setImageUrl] = useState(''); // (для ЗАВДАННЯ 6)
    const [rating, setRating] = useState('G'); // (для ЗАВДАННЯ 7)
    const [review, setReview] = useState(''); // (Додатковий функціонал)
    const [errors, setErrors] = useState({}); // (для ЗАВДАННЯ 10)
    const [newActorName, setNewActorName] = useState(''); // (Додатковий функціонал)
    const [isCreatingStudio, setIsCreatingStudio] = useState(false); // (Додатковий)

    // ---
    // ЗАВДАННЯ 3: Використання useContext для отримання 'dispatch'
    // ---
    // 'dispatch' дозволяє відправляти 'actions' у 'reducer'
    // для зміни data storage (додавання нових акторів/студій).
    const { dispatch } = useContext(MovieContext);

    // Готуємо опції для 'react-select' (ЗАВДАННЯ 7)
    const studioOptions = useMemo(
        () =>
            studios.map((studio) => ({
                value: studio.id, // ID для зв'язку M:1
                label: studio.name,
            })),
        [studios]
    );

    // Заповнення форми при редагуванні (для ЗАВДАННЯ 1: Update)
    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title);
            setStudioId(initialData.studioId);
            setSelectedActorIds(initialData.actorIds);
            setImageUrl(initialData.imageUrl || '');
            setRating(initialData.rating || 'G');
            setReview(initialData.review || '');
        } else {
            // Очищення форми (для ЗАВДАННЯ 1: Create)
            setTitle('');
            setStudioId('');
            setSelectedActorIds([]);
            setImageUrl('');
            setRating('G');
            setReview('');
        }
        // Скидаємо помилки валідації при кожній зміні
        setErrors({});
        setNewActorName('');
    }, [initialData]);

    // Обробник для чекбоксів (ЗАВДАННЯ 7: Checkbox)
    const handleActorChange = (actorId) => {
        setSelectedActorIds((prevIds) =>
            prevIds.includes(actorId)
                ? prevIds.filter((id) => id !== actorId)
                : [...prevIds, actorId]
        );
    };

    // ---
    // Головний обробник відправки форми
    // Реалізує ЗАВДАННЯ 1 (Create/Update) та ЗАВДАННЯ 10 (Валідація)
    // ---
    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            title,
            studioId,
            actorIds: selectedActorIds,
            imageUrl, // (для ЗАВДАННЯ 6)
            rating,
            review,
        };

        // 1. Викликаємо нашу функцію валідації (ЗАВДАННЯ 10)
        const validationErrors = validateForm(formData);
        setErrors(validationErrors);

        // 2. Перевіряємо, чи є помилки
        if (Object.keys(validationErrors).length === 0) {
            // 3. Якщо помилок немає - викликаємо 'onSubmit' (ЗАВДАННЯ 1)
            onSubmit(formData);
        } else {
            console.log('Validation failed:', validationErrors);
        }
    };

    // ---
    // Обробник кнопки "Додати актора"
    // Реалізує ЗАВДАННЯ 3 (dispatch action у reducer)
    // ---
    const handleAddNewActor = () => {
        const trimmedName = newActorName.trim();
        if (trimmedName === '') {
            alert("Будь ласка, введіть ім'я актора.");
            return;
        }
        // Перевірка на дублікат
        const exists = actors.find(
            (actor) => actor.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (exists) {
            alert('Такий актор вже є у списку.');
            setNewActorName('');
            return;
        }

        const newActor = {
            id: `a${actors.length + 1}_${Date.now()}`,
            name: trimmedName,
        };
        // Відправляємо дію 'ADD_ACTOR' у reducer (ЗАВДАННЯ 3)
        dispatch({ type: ACTIONS.ADD_ACTOR, payload: newActor });
        setNewActorName('');
    };

    // ---
    // Обробник для створення студії в 'CreatableSelect'
    // Реалізує ЗАВДАННЯ 3 (dispatch action) та ЗАВДАННЯ 7 (Select)
    // ---
    const handleCreateStudio = (inputValue) => {
        setIsCreatingStudio(true);
        const trimmedName = inputValue.trim();
        const exists = studios.find(
            (studio) => studio.name.toLowerCase() === trimmedName.toLowerCase()
        );
        if (exists) {
            alert('Така студія вже є у списку.');
            setIsCreatingStudio(false);
            return;
        }

        const newStudio = {
            id: `s${studios.length + 1}_${Date.now()}`,
            name: trimmedName,
        };

        // Відправляємо дію 'ADD_STUDIO' у reducer (ЗАВДАННЯ 3)
        dispatch({ type: ACTIONS.ADD_STUDIO, payload: newStudio });
        // Одразу обираємо цю студію
        setStudioId(newStudio.id);
        setIsCreatingStudio(false);
    };

    // --- JSX (Розмітка) ---
    return (
        <form onSubmit={handleSubmit} className="movie-form" noValidate>
            {/* Поле 1: Назва (Валідація) */}
            <div className="form-group">
                <label>Назва</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    // ЗАВДАННЯ 10: Динамічний клас для стилізації помилки
                    className={errors.title ? 'is-invalid' : ''}
                />
                {/* ЗАВДАННЯ 10: Відображення повідомлення про помилку */}
                {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            {/* Поле 2: URL Фотографії (ЗАВДАННЯ 6 + 10) */}
            <div className="form-group">
                <label>URL Фотографії</label>
                <input
                    type="text"
                    placeholder="https://..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className={errors.imageUrl ? 'is-invalid' : ''}
                />
                {errors.imageUrl && (
                    <span className="error-message">{errors.imageUrl}</span>
                )}
            </div>

            {/*
       * Поле 3: Кінокомпанія
       * ЗАВДАННЯ 7: Використання 'select' (сторонньої бібліотеки
       * 'react-select') з можливістю пошуку та створення.
       * Це також UI для зв'язку M:1 (ЗАВДАННЯ 1).
       */}
            <div className="form-group">
                <label>Кінокомпанія</label>
                <CreatableSelect
                    isClearable
                    isDisabled={isCreatingStudio}
                    isLoading={isCreatingStudio}
                    onChange={(selectedOption) =>
                        setStudioId(selectedOption ? selectedOption.value : '')
                    }
                    onCreateOption={handleCreateStudio} // Дозволяє створювати нові
                    options={studioOptions}
                    value={studioOptions.find((option) => option.value === studioId)}
                    placeholder="Пошук або створення студії..."
                    formatCreateLabel={(inputValue) => `Створити "${inputValue}"`}
                />
                {/* ЗАВДАННЯ 10: Валідація 'select' */}
                {errors.studioId && (
                    <span className="error-message">{errors.studioId}</span>
                )}
            </div>

            {/*
       * Поле 4: Рейтинг
       * ЗАВДАННЯ 7: Використання 'radio button'.
       */}
            <div className="form-group">
                <label>Рейтинг</label>
                <div className="radio-group">
                    {ratingOptions.map((option) => (
                        <label key={option}>
                            <input
                                type="radio"
                                name="rating"
                                value={option}
                                checked={rating === option}
                                onChange={(e) => setRating(e.target.value)}
                            />
                            {option}
                        </label>
                    ))}
                </div>
                {errors.rating && (
                    <span className="error-message">{errors.rating}</span>
                )}
            </div>

            {/* Поле 5: Відгук (Додатковий функціонал) */}
            <div className="form-group">
                <label>Ваш короткий відгук (необов'язково)</label>
                <textarea
                    value={review}
                    onChange={(e) => setReview(e.target.value)}
                    placeholder="Чим вам сподобався цей фільм?.."
                    rows="3"
                ></textarea>
            </div>

            {/*
       * Поле 6: Актори
       * ЗАВДАННЯ 7: Використання 'checkbox'.
       * Це також UI для зв'язку M:M (ЗАВДАННЯ 1).
       */}
            <div className="form-group">
                <label>Актори</label>
                <div className="checkbox-group">
                    {actors.map((actor) => (
                        <label key={actor.id}>
                            <input
                                type="checkbox"
                                checked={selectedActorIds.includes(actor.id)}
                                onChange={() => handleActorChange(actor.id)}
                            />
                            {actor.name}
                        </label>
                    ))}
                </div>
                {/* ЗАВДАННЯ 10: Валідація 'checkbox' (min 1) */}
                {errors.actors && (
                    <span className="error-message">{errors.actors}</span>
                )}
            </div>

            {/* Поле 7: Додати нового актора (Додатковий функціонал + ЗАВДАННЯ 3) */}
            <div className="form-group add-new-actor-group">
                <label>Додати нового актора до списку</label>
                <div className="add-new-actor-input-group">
                    <input
                        type="text"
                        placeholder="Ім'я нового актора..."
                        value={newActorName}
                        onChange={(e) => setNewActorName(e.target.value)}
                    />
                    <button type="button" onClick={handleAddNewActor}>
                        Додати
                    </button>
                </div>
            </div>

            {/* Поле 8: Кнопки (Submit / Cancel) */}
            <div className="form-actions">
                <button type="submit">{initialData ? 'Оновити' : 'Створити'}</button>
                <button type="button" onClick={onCancel}>
                    Скасувати
                </button>
            </div>
        </form>
    );
}

export default MovieForm;

