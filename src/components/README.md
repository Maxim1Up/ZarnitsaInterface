# Компонент Icon

Универсальный компонент для отображения SVG иконок с поддержкой различных размеров, цветов и интерактивности.

## Использование

```tsx
import Icon from './components/Icon';

// Базовое использование
<Icon name="home" />

// С кастомным размером и цветом
<Icon name="heart" color="red" size="lg" />

// Интерактивная иконка
<Icon 
  name="settings" 
  color="blue" 
  size="md"
  onClick={() => console.log('Настройки открыты')}
  className="hover:scale-110 transition-transform"
/>
```

## Пропсы

| Проп | Тип | По умолчанию | Описание |
|------|-----|--------------|----------|
| `name` | `IconName` | - | **Обязательный.** Название иконки |
| `color` | `PredefinedColor \| string` | `'currentColor'` | Цвет иконки (предопределенный или кастомный) |
| `size` | `IconSize` | `'md'` | Размер иконки |
| `className` | `string` | `''` | Дополнительные CSS классы |
| `onClick` | `() => void` | - | Обработчик клика |

## Доступные иконки

Компонент загружает SVG файлы из папки `src/assets/icons/` по имени файла (без расширения). Например:
- `flag` - загрузит `src/assets/icons/flag.svg`
- `phone` - загрузит `src/assets/icons/phone.svg`
- `email` - загрузит `src/assets/icons/email.svg`
- `test-icon` - загрузит `src/assets/icons/test-icon.svg`
- Любое другое имя - попытается загрузить соответствующий SVG файл

### Как добавить новую иконку:
1. Поместите SVG файл в папку `src/assets/icons/`
2. Используйте имя файла (без расширения) в компоненте
3. Компонент автоматически адаптирует viewBox для правильного отображения

## Предопределенные цвета

- `primary` - Основной цвет (#3b82f6)
- `secondary` - Вторичный цвет (#6b7280)
- `success` - Успех (#10b981)
- `warning` - Предупреждение (#f59e0b)
- `error` - Ошибка (#ef4444)
- `info` - Информация (#06b6d4)
- `white` - Белый (#ffffff)
- `black` - Черный (#000000)
- `gray` - Серый (#6b7280)
- `red` - Красный (#ef4444)
- `green` - Зеленый (#10b981)
- `blue` - Синий (#3b82f6)
- `yellow` - Желтый (#f59e0b)
- `purple` - Фиолетовый (#8b5cf6)
- `pink` - Розовый (#ec4899)
- `orange` - Оранжевый (#f97316)

## Размеры

### Предопределенные размеры
- `xs` - 12px
- `sm` - 16px
- `md` - 24px (по умолчанию)
- `lg` - 32px
- `xl` - 48px
- `2xl` - 64px

### Кастомные размеры
```tsx
// Число (в пикселях)
<Icon name="home" size={30} />

// Строка с единицами измерения
<Icon name="home" size="2rem" />
<Icon name="home" size="100%" />
```

## Примеры

### Разные размеры
```tsx
<Icon name="home" size="xs" />
<Icon name="home" size="sm" />
<Icon name="home" size="md" />
<Icon name="home" size="lg" />
<Icon name="home" size="xl" />
```

### Разные цвета
```tsx
<Icon name="heart" color="red" />
<Icon name="star" color="yellow" />
<Icon name="check" color="green" />
<Icon name="info" color="blue" />
<Icon name="warning" color="orange" />
```

### Кастомные цвета
```tsx
<Icon name="heart" color="#ff6b6b" />
<Icon name="star" color="#4ecdc4" />
<Icon name="check" color="#45b7d1" />
```

### SVG иконки
```tsx
// Загружает src/assets/icons/flag.svg
<Icon name="flag" color="blue" size="lg" />

// Загружает src/assets/icons/phone.svg
<Icon name="phone" color="green" size="md" />

// Загружает src/assets/icons/email.svg
<Icon name="email" color="purple" size="xl" />

// Загружает src/assets/icons/test-icon.svg
<Icon name="test-icon" color="orange" size="lg" />
```

### Интерактивные иконки
```tsx
<Icon 
  name="flag" 
  color="red" 
  size="lg"
  onClick={() => alert('Флаг нажат!')}
  className="hover:scale-110 transition-transform"
/>
```

### Кнопки с иконками
```tsx
<button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg">
  <Icon name="phone" size="sm" />
  Позвонить
</button>
```

## Стилизация

Компонент поддерживает дополнительные CSS классы через проп `className`. Это позволяет легко интегрировать иконки с Tailwind CSS или другими CSS фреймворками.

```tsx
<Icon 
  name="home" 
  className="p-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
/>
```

## Типобезопасность

Компонент полностью типизирован с TypeScript. Все доступные иконки, цвета и размеры определены в типах, что обеспечивает автодополнение и проверку типов на этапе компиляции.
