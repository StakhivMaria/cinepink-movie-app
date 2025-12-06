/**
 * =====================================================================
 * ЗАВДАННЯ: 9. Draggable Modal Window
 * =====================================================================
 *
 * Цей компонент реалізує модальне вікно, яке можна перетягувати.
 * Ми використовуємо сторонню бібліотеку 'react-draggable' для
 * реалізації функціоналу перетягування.
 *
 * Це вікно використовується в `MoviesPage.js` для відображення
 * форми `MovieForm.js` (для Створення та Оновлення фільмів).
 */

import React, { useRef } from 'react';
// Імпортуємо 'useRef' для коректної роботи з 'react-draggable' у StrictMode
import Draggable from 'react-draggable'; // 1. Імпорт сторонньої бібліотеки

// 'isOpen' - контролює, чи видиме вікно
// 'onClose' - функція для закриття вікна (викликається кнопкою 'X')
// 'title' - заголовок вікна
// 'children' - вміст вікна (в нашому випадку, це <MovieForm />)
function DraggableModal({ isOpen, onClose, title, children }) {
    // 'nodeRef' необхідний для 'react-draggable', щоб уникнути
    // застарілого методу 'findDOMNode' та помилок у React.StrictMode
    const nodeRef = useRef(null);

    // Якщо вікно не відкрите, нічого не рендеримо
    if (!isOpen) {
        return null;
    }

    return (
        // 'modal-backdrop' - це напівпрозорий фон за вікном
        <div className="modal-backdrop">
            {/*
       * 2. Ключовий компонент 'Draggable'.
       * Він робить свій дочірній елемент (<div ... ref={nodeRef}>)
       * таким, що його можна перетягувати.
       */}
            <Draggable
                // 'handle' вказує, за який елемент можна тягнути.
                // Ми дозволяємо тягнути ТІЛЬКИ за заголовок (.modal-header).
                handle=".modal-header"
                // 'bounds' обмежує перетягування межами батьківського елемента
                // (в даному випадку, межами екрану).
                bounds="parent"
                // 'nodeRef' - це посилання на елемент, який ми тягнемо
                nodeRef={nodeRef}
            >
                {/* 'ref={nodeRef}' - ми передаємо 'ref' безпосередньо DOM-елементу */}
                <div className="modal-content" ref={nodeRef}>
                    <div className="modal-header">
                        <h4>{title}</h4>
                        {/* Кнопка 'X' для закриття модального вікна */}
                        <button onClick={onClose} className="modal-close-btn">
                            &times;
                        </button>
                    </div>
                    <div className="modal-body">{children}</div>
                </div>
            </Draggable>
        </div>
    );
}

export default DraggableModal;
