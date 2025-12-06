/**
 * =====================================================================
 * ЗАВДАННЯ: 8. Акордеон
 * =====================================================================
 *
 * Цей компонент реалізує функціонал "акордеону".
 * Він використовується в `MovieItem.js` для приховування/відображення
 * списку акторів.
 */

import React, { useState } from 'react';

// Компонент приймає 'title' (що бачимо завжди)
// та 'children' (вміст, який буде приховуватись)
function Accordion({ title, children }) {
    // Використовуємо 'useState' для керування станом (відкрито/закрито)
    const [isOpen, setIsOpen] = useState(false);

    // Функція для перемикання стану при кліку на заголовок
    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="accordion-item">
            {/* Заголовок, який реагує на клік */}
            <div className="accordion-title" onClick={toggleAccordion}>
                {/* Іконка змінюється залежно від стану 'isOpen' */}
                <span>{isOpen ? '▼' : '►'}</span>
                {title}
            </div>

            {/*
       * Ключова логіка:
       * Цей блок рендериться (показується) ТІЛЬКИ ЯКЩО 'isOpen' === true.
       * Це і є реалізація приховування/відображення.
       */}
            {isOpen && <div className="accordion-content">{children}</div>}
        </div>
    );
}

export default Accordion;
