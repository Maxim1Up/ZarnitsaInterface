# Использование шрифтов в проекте

## Структура папки
```
src/assets/fonts/
├── fonts.css          # CSS файл с @font-face правилами
├── README.md          # Этот файл с инструкциями
└── [ваши шрифты]      # Файлы шрифтов (.woff2, .woff, .ttf)
```

## Как добавить новый шрифт

### 1. Поместите файлы шрифтов в папку `src/assets/fonts/`

Рекомендуемые форматы (в порядке приоритета):
- `.woff2` - самый современный и сжатый формат
- `.woff` - хорошая совместимость
- `.ttf` - fallback для старых браузеров

### 2. Добавьте @font-face правило в `fonts.css`

```css
@font-face {
  font-family: 'YourFontName';
  src: url('./YourFont-Regular.woff2') format('woff2'),
       url('./YourFont-Regular.woff') format('woff'),
       url('./YourFont-Regular.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

### 3. Добавьте шрифт в Tailwind конфигурацию

В `tailwind.config.ts`:
```typescript
fontFamily: {
  'your-font': ['YourFontName', 'sans-serif'],
}
```

### 4. Используйте в компонентах

```jsx
// С помощью Tailwind классов
<h1 className="font-your-font text-4xl">Заголовок</h1>

// Или с помощью CSS
<h1 style={{ fontFamily: 'YourFontName' }}>Заголовок</h1>
```

## Примеры использования

### Обычный шрифт
```jsx
<div className="font-custom text-2xl">
  Текст с кастомным шрифтом
</div>
```

### Variable Font (с переменным весом)
```jsx
<div className="font-custom-variable font-[300] text-xl">
  Текст с переменным весом
</div>
```

### Комбинирование с другими стилями
```jsx
<h1 className="font-custom text-6xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text">
  Градиентный текст с кастомным шрифтом
</h1>
```

## Рекомендации

1. **Используйте font-display: swap** для лучшей производительности
2. **Предоставляйте fallback шрифты** в font-family
3. **Оптимизируйте файлы шрифтов** - используйте только нужные символы
4. **Проверяйте лицензии** на коммерческое использование шрифтов

