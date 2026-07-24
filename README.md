# PagePerfomanceReview


## Требования

- Node.js 18+
- npm

## Установка

```bash
npm install   # установка зависимостей
npm ci        # альтернатива для «чистой» установки строго по package-lock.json
```

## Основные команды

```bash
npm run dev       # запуск дев-сервера с горячей перезагрузкой
npm run build     # продакшн-сборка в каталог dist/
npm run preview   # локальный просмотр собранной продакшн-версии
```

## Структура проекта

```
.
├── package.json
├── postcss.config.js          # конфигурация PostCSS (postcss-import)
├── vite.config.js             # конфигурация Vite: root = src, вывод = ../dist
└── src/
    ├── index.html             # входной HTML, ссылается на styles.css и scripts.js
    ├── fonts/                 # локальные файлы шрифтов (.woff2 и др.)
    ├── img/                   # растровые (png/jpg/webp) и svg-изображения
    ├── styles/
    │   ├── base/
    │   │   ├── fonts.css       # объявления @font-face
    │   │   ├── reset.css       # современный сброс стилей CSS
    │   │   └── variables.css   # дизайн-токены в :root
    │   ├── modules/
    │   │   └── example.css     # стили отдельных компонентов
    │   ├── utils/
    │   │   ├── container.css    # обёртка с ограничением по ширине
    │   │   ├── text.css         # вспомогательные классы типографики
    │   │   └── visually-hidden.css
    │   └── styles.css          # единая точка входа CSS (импортирует все слои)
    └── js/
        ├── modules/
        │   └── example.js       # пример ESM-модуля
        └── scripts.js           # единая точка входа JS (импортирует модули)
```

## Как работать с проектом

Этот раздел описывает точные правила подключения шрифтов, изображений, CSS и
JS-модулей.

### Шрифты

1. Поместите файлы шрифтов в `src/fonts/` (например, `.woff2`).
2. Объявите `@font-face` в `src/styles/base/fonts.css`. Путь в `url()`
   указывается относительно этого файла:

   ```css
   @font-face {
     font-family: 'App Sans';
     src: url('../../fonts/example.woff2') format('woff2');
     font-style: normal;
     font-weight: 400;
     font-display: swap;
   }
   ```

3. Для разных начертаний и стилей одного шрифта добавляйте отдельные
   объявления `@font-face` с соответствующими `font-weight` и `font-style`:

   ```css
   @font-face {
     font-family: 'App Sans';
     src: url('../../fonts/example-bold.woff2') format('woff2');
     font-style: normal;
     font-weight: 700;
     font-display: swap;
   }
   ```

4. При необходимости объявите CSS-переменную с именем шрифта в
   `src/styles/base/variables.css` (это не обязательно, но удобно для
   повторного использования):

   ```css
   :root {
     --font-primary: 'App Sans', sans-serif;
   }
   ```

   и примените её в модуле:

   ```css
   body {
     font-family: var(--font-primary);
   }
   ```

### Изображения в HTML

1. Поместите файлы в `src/img/`, при необходимости сохраняя вложенные папки
   (например, `src/img/icons/`).
2. `src/index.html` — это корневой HTML Vite, поэтому пути указываются
   относительно него: `./img/photo.webp`, `./img/icons/star.svg`.
3. Обычное изображение с осмысленным `alt`, размерами и ленивой загрузкой:

   ```html
   <img
     src="./img/photo.webp"
     alt="Команда за обсуждением проекта"
     width="800"
     height="600"
     loading="lazy"
   >
   ```

4. Для WebP с запасным вариантом в JPG/PNG используйте `<picture>`:

   ```html
   <picture>
     <source srcset="./img/hero.webp" type="image/webp">
     <img src="./img/hero.jpg" alt="Главный экран приложения" width="1200" height="600" loading="lazy">
   </picture>
   ```


### Изображения в CSS

1. Ссылайтесь на изображения относительным путём от CSS-файла, в котором
   находится правило. Например, из `src/styles/modules/hero.css`:

   ```css
   .hero {
     background-image: url('../../img/hero.webp');
   }
   ```

2. Путь считается **не от `styles.css`**, а от того файла, где написан
   `url()`. Если файл лежит глубже, добавляйте нужное количество `../`:

   ```css
   /* src/styles/modules/cards/card.css */
   .card__icon {
     background-image: url('../../../img/icons/star.svg');
   }
   ```

3. Поддерживаемые форматы: PNG, JPG, WebP и SVG.
4. После сборки все такие пути остаются относительными, а сами файлы из
   `src/img/` целиком копируются в `dist/assets/img/` с сохранением
   вложенных папок.

### Подключение CSS

1. Все CSS-файлы подключаются только через единую точку входа
   `src/styles/styles.css` — она указана в `index.html` и ничего больше в
   HTML не подключается напрямую.

3. Новые `@import` добавляются **ниже** :

   ```css
   @import './base/variables.css';
   @import './utils/text.css;
   @import './modules/header.css';
   ```

5. При сборке `postcss-import` встраивает («схлопывает») все `@import` в
   единую таблицу стилей, сохраняя привязку к слоям, поэтому порядок
   каскада остаётся предсказуемым независимо от того, где встречается
   импорт.

### Подключение JavaScript

1. Функциональные модули располагаются в `src/js/modules/` и подключаются
   из единой точки входа `src/js/scripts.js` (она подключена в `index.html`
   через `<script type="module">`).
2. Именованный экспорт и импорт:

   ```js
   // src/js/modules/counter.js
   export function counter() { /* ... */ }
   ```

   ```js
   // src/js/scripts.js
   import { counter } from './modules/counter.js';
   ```

3. Экспорт и импорт по умолчанию:

   ```js
   // src/js/modules/menu.js
   export default function initMenu() { /* ... */ }
   ```

   ```js
   // src/js/scripts.js
   import initMenu from './modules/menu.js';
   ```

4. Вызывайте функции инициализации прямо в `scripts.js`:

   ```js
   // src/js/scripts.js
   import { counter } from './modules/counter.js';
   import initMenu from './modules/menu.js';

   counter();
   initMenu();
   ```

5. Проект использует нативные ESM-модули браузера, поэтому в путях импорта
   всегда указывайте явное расширение `.js` (например, `./modules/menu.js`,
   а не `./modules/menu`).

