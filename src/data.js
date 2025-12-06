/**
 * =====================================================================
 * ПОЧАТКОВІ ДАНІ (data.js)
 * =====================================================================
 *
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 *
 * 1.  ...дані яких можна просто захардкодити в data storage:
 * - Цей файл слугує початковим "захардкодженим" сховищем.
 * - Він визначає дані для всіх трьох сутностей.
 *
 * 1.  Головна сутність (Кінофільм):
 * - 'initialMovies' є масивом для головної сутності.
 *
 * 1.  ...зв’язками багато до одного (Кінокомпанія)...
 * - 'studios' є масивом для сутності M:1.
 * - 'initialMovies' містить 'studioId' для зв'язку.
 *
 * 1.  ...і багато до багатьох (Кіноактор)...
 * - 'actors' є масивом для сутності M:M.
 * - 'initialMovies' містить 'actorIds' (масив) для зв'язку.
 *
 * 6.  Оновлення фотографії головної сутності:
 * - 'initialMovies' містить поле 'imageUrl' для фото.
 *
 * 7.  Select, Checkbox, Radio button:
 * - 'initialMovies' містить поле 'rating' для Radio button.
 *
 * (ПРИМІТКА: Хоча 'actors' та 'studios' завантажуються звідси,
 * 'MovieContext.js' копіює їх у "живий" стан,
 * що дозволяє нам динамічно додавати нових акторів/студії).
 */

// Сутність 1: Кінокомпанії (Відношення "Багато до одного" з Movie)
// ЗАВДАННЯ 1: Сутність для зв'язку M:1
export const studios = [
    { id: 's1', name: 'Warner Bros.' },
    { id: 's2', name: 'Paramount Pictures' },
    { id: 's3', name: '20th Century Fox' },
    { id: 's4', name: 'Universal Pictures' },
];

// Сутність 2: Актори (Відношення "Багато до багатьох" з Movie)
// ЗАВДАННЯ 1: Сутність для зв'язку M:M
export const actors = [
    { id: 'a1', name: 'Keanu Reeves' },
    { id: 'a2', name: 'Leonardo DiCaprio' },
    { id: 'a3', name: 'Scarlett Johansson' },
    { id: 'a4', name: 'Tom Hanks' },
    { id: 'a5', name: 'Margot Robbie' },
];

// ЗАВДАННЯ 1: Головна сутність (Кінофільм)
// Це початковий список, який завантажується при старті програми.
export const initialMovies = [
    {
        id: 'm1',
        title: 'The Matrix',
        studioId: 's1', // ЗАВДАННЯ 1 (зв'язок M:1)
        actorIds: ['a1', 'a3'], // ЗАВДАННЯ 1 (зв'язок M:M)
        imageUrl: // ЗАВДАННЯ 6 (Фото)
            'https://upload.wikimedia.org/wikipedia/en/thumb/d/db/The_Matrix.png/250px-The_Matrix.png',
        rating: 'R', // ЗАВДАННЯ 7 (Radio button)
        review: 'Легендарний фільм! Змінив моє бачення кіно.', // Додаткова фіча
    },
    {
        id: 'm2',
        title: 'Inception',
        studioId: 's1',
        actorIds: ['a2', 'a5'],
        imageUrl:
            'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg',
        rating: 'PG-13',
        review: 'Складний, але неймовірно захоплюючий сюжет.',
    },
    {
        id: 'm3',
        title: 'Forrest Gump',
        studioId: 's2',
        actorIds: ['a4'],
        imageUrl:
            'https://cdn.planetakino.ua/old-movie-files/00000000000000000000000000002104/opt_null',
        rating: 'PG-13',
        review: '',
    },
    {
        id: 'm4',
        title: 'Avatar',
        studioId: 's3',
        actorIds: ['a3'],
        imageUrl:
            'https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
        rating: 'PG-13',
        review: 'Класна аватарка!',
    },
    {
        id: 'm5',
        title: 'Jurassic Park',
        studioId: 's4',
        actorIds: ['a3', 'a4'],
        imageUrl:
            'https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_.jpg',
        rating: 'PG-13',
        review: '',
    },
];

