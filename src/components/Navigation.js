/**
 * =====================================================================
 * ЗАВДАННЯ, ЯКІ РЕАЛІЗУЄ ЦЕЙ ФАЙЛ:
 * =====================================================================
 *
 * 5.  Меню... 3 різних сторінки: Цей компонент створює
 * головне меню (навігацію) для переходу між сторінками.
 * Він використовує 'react-router-dom'.
 */

import React from 'react';
// 'NavLink' - це спеціальний компонент 'Link' з 'react-router-dom',
// який знає, яка сторінка зараз "активна", і додає їй клас 'active'.
import { NavLink } from 'react-router-dom';

function Navigation() {
    return (
        <nav className="main-nav">
            <ul>
                {/*
         * Посилання 1: Головна (HomePage)
         * 'to="/"' - це URL-шлях
         */
                }
                <li>
                    <NavLink to="/">Головна</NavLink>
                </li>

                {/*
         * Посилання 2: Фільми (MoviesPage)
         * 'to="/movies"' - це URL-шлях до нашої CRUD-сторінки
         */
                }
                <li>
                    <NavLink to="/movies">Фільми</NavLink>
                </li>

                {/*
         * Посилання 3: Добірки (PicksPage)
         * 'to="/picks"' - це URL-шлях до нашої третьої, унікальної сторінки
         */
                }
                <li>
                    <NavLink to="/picks">Добірки</NavLink>
                </li>
            </ul>
        </nav>
    );
}

export default Navigation;
