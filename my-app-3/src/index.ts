import * as React from 'react';           // Подключаем сам модуль React
import { StrictMode } from 'react';       // Подключаем StrictMode отдельно
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';               // Подключаем Router и другие компоненты

import './index.css';                    // Импортируем CSS-файл
import App from './App';                 // Импортируем основной компонент App

ReactDOM.render(                         // Используем метод рендеринга из ReactDOM
  <StrictMode>                           // Оборачиваем всё в строгий режим
    <Router>                             // Начинаем новый роутер
      <Routes>                           // Определяем маршруты
        <Route path="/" element={<App />}/>  // Главная страница - компонент App
      </Routes>
    </Router>
  </StrictMode>,
  document.getElementById('root')        // Куда выводить DOM
);