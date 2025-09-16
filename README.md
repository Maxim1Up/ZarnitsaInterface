# ZarnitsaInterface - UI Components Library
**React + TS, Tailwind CSS**

Компоненты интерфейса с таймерами, шкалами прогресса и флагами команд.

<img width="2147" height="1071" alt="image" src="https://github.com/user-attachments/assets/7f9ad227-4d53-43bd-a339-27956290bae9" />


## Компоненты

### 1. Icon

Компонент для отображения SVG иконок с поддержкой динамической загрузки.

#### Props

| Prop | Тип | Обязательный | По умолчанию | Описание |
|------|-----|--------------|--------------|----------|
| `name` | `IconName` | ✅ | - | Имя иконки (без расширения .svg) |
| `color` | `PredefinedColor \| string` | ❌ | `'currentColor'` | Цвет иконки |
| `size` | `IconSize` | ❌ | `'md'` | Размер иконки |
| `className` | `string` | ❌ | `''` | Дополнительные CSS классы |
| `onClick` | `() => void` | ❌ | - | Обработчик клика |

#### Типы

```typescript
type IconName = string; // Имя файла иконки в папке src/assets/icons/

type PredefinedColor = 
  | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info'
  | 'white' | 'black' | 'gray' | 'red' | 'green' | 'blue' 
  | 'yellow' | 'purple' | 'pink' | 'orange';

type IconSize = 
  | 'xs'    // 12px
  | 'sm'    // 16px  
  | 'md'    // 24px
  | 'lg'    // 32px
  | 'xl'    // 48px
  | '2xl'   // 64px
  | number  // Кастомный размер в пикселях
  | string; // Кастомный размер (например, '2rem', '100%')
```

#### Примеры использования

```tsx
import { Icon } from './components';

// Базовая иконка
<Icon name="flag" />

// Иконка с цветом и размером
<Icon name="flag" color="blue" size="lg" />

// Иконка с кастомным размером
<Icon name="flag" size={40} />

// Интерактивная иконка
<Icon name="flag" onClick={() => console.log('Clicked!')} />
```

---

### 2. TeamFlags

Компонент для отображения флагов команд с подсчетом очков.

#### Props

| Prop | Тип | Обязательный | По умолчанию | Описание |
|------|-----|--------------|--------------|----------|
| `team1Score` | `number` | ✅ | - | Количество очков первой команды |
| `team2Score` | `number` | ✅ | - | Количество очков второй команды |
| `team1Color` | `PredefinedColor \| string` | ✅ | - | Цвет флагов первой команды |
| `team2Color` | `PredefinedColor \| string` | ✅ | - | Цвет флагов второй команды |
| `size` | `IconSize` | ❌ | `'lg'` | Размер флагов |
| `className` | `string` | ❌ | `''` | Дополнительные CSS классы |

#### Логика работы

- Максимальное количество флагов: 3
- Флаги первой команды окрашиваются слева направо
- Флаги второй команды окрашиваются справа налево
- Неокрашенные флаги остаются серыми с пониженной прозрачностью

#### Примеры использования

```tsx
import { TeamFlags } from './components';

// Базовая конфигурация
<TeamFlags
  team1Score={2}
  team2Score={1}
  team1Color="blue"
  team2Color="red"
/>

// С кастомным размером
<TeamFlags
  team1Score={0}
  team2Score={3}
  team1Color="green"
  team2Color="yellow"
  size="sm"
/>

// С кастомными цветами
<TeamFlags
  team1Score={1}
  team2Score={1}
  team1Color="#FF6B6B"
  team2Color="#4ECDC4"
  size={40}
/>
```

---

### 3. Scale

Компонент для отображения шкалы прогресса с настраиваемым направлением и стилями.

#### Props

| Prop | Тип | Обязательный | По умолчанию | Описание |
|------|-----|--------------|--------------|----------|
| `direction` | `ScaleDirection` | ✅ | - | Направление заполнения шкалы |
| `color` | `ScaleColor` | ✅ | - | Цвет заполнения шкалы |
| `maxValue` | `number` | ✅ | - | Максимальное значение |
| `currentValue` | `number` | ✅ | - | Текущее значение |
| `className` | `string` | ❌ | `''` | Дополнительные CSS классы |
| `height` | `number \| string` | ❌ | `20` | Высота шкалы |
| `borderRadius` | `number \| string` | ❌ | `4` | Радиус скругления |
| `trackColor` | `ScaleColor` | ❌ | `'gray'` | Цвет фона шкалы |
| `trackBorder` | `string` | ❌ | `'none'` | Граница фона шкалы |
| `sliderColor` | `ScaleColor` | ❌ | `'white'` | Цвет слайдера |
| `sliderBorder` | `string` | ❌ | `'2px solid rgb(63, 199, 84)'` | Граница слайдера |

#### Типы

```typescript
type ScaleDirection = 'left-to-right' | 'right-to-left';
type ScaleColor = PredefinedColor | string;
```

#### Примеры использования

```tsx
import { Scale } from './components';

// Базовая шкала
<Scale
  direction="left-to-right"
  color="blue"
  maxValue={100}
  currentValue={50}
/>

// Шкала с кастомными стилями
<Scale
  direction="right-to-left"
  color="red"
  maxValue={100}
  currentValue={75}
  height={25}
  trackColor="dark"
  trackBorder="2px solid rgb(19, 189, 201)"
  sliderColor="yellow"
  sliderBorder="1px solid rgb(119, 255, 107)"
/>

// Шкала с кастомной высотой
<Scale
  direction="left-to-right"
  color="green"
  maxValue={100}
  currentValue={33}
  height="30px"
  borderRadius="10px"
/>
```

---

### 4. FinishTimeAndScale

Компонент для отображения таймера обратного отсчета с визуальной шкалой прогресса.

#### Props

| Prop | Тип | Обязательный | По умолчанию | Описание |
|------|-----|--------------|--------------|----------|
| `initialTime` | `string` | ✅ | - | Начальное время в формате "mm:ss" |
| `currentTime` | `string` | ✅ | - | Текущее время в формате "mm:ss" |
| `color` | `ScaleColor` | ✅ | - | Цвет шкалы |
| `direction` | `ScaleDirection` | ✅ | - | Направление заполнения шкалы |
| `className` | `string` | ❌ | `''` | Дополнительные CSS классы |
| `height` | `number \| string` | ❌ | `20` | Высота шкалы |
| `trackColor` | `ScaleColor` | ❌ | `'gray'` | Цвет фона шкалы |
| `sliderColor` | `ScaleColor` | ❌ | `'white'` | Цвет слайдера |
| `textColor` | `ScaleColor` | ❌ | `color` | Цвет текста времени |
| `textSize` | `TextSize` | ❌ | `'lg'` | Размер текста времени |

#### Типы

```typescript
type TextSize = 
  | 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl'
  | number  // Кастомный размер в пикселях
  | string; // Кастомный размер
```

#### Логика работы

- Прогресс рассчитывается как `(initialTime - currentTime) / initialTime * 100`
- Время отображается с белой обводкой для лучшей читаемости
- Позиция текста зависит от направления шкалы

#### Примеры использования

```tsx
import { FinishTimeAndScale } from './components';

// Базовый таймер
<FinishTimeAndScale
  initialTime="05:00"
  currentTime="03:30"
  color="green"
  direction="left-to-right"
  textColor="green"
/>

// Таймер с кастомными стилями
<FinishTimeAndScale
  initialTime="10:00"
  currentTime="07:45"
  color="red"
  direction="right-to-left"
  trackColor="gray"
  sliderColor="yellow"
  textColor="red"
/>

// Таймер с кастомным размером текста
<FinishTimeAndScale
  initialTime="03:00"
  currentTime="01:45"
  color="blue"
  direction="left-to-right"
  height={30}
  textColor="blue"
  textSize="2xl"
/>

// Таймер с кастомным размером текста в пикселях
<FinishTimeAndScale
  initialTime="02:00"
  currentTime="01:20"
  color="purple"
  direction="right-to-left"
  textColor="purple"
  textSize={28}
/>
```

---

## Цветовая палитра

Все компоненты поддерживают следующие предопределенные цвета:

- **primary** - Синий (#3B82F6)
- **secondary** - Серый (#6B7280)
- **success** - Зеленый (#10B981)
- **warning** - Желтый (#F59E0B)
- **error** - Красный (#EF4444)
- **info** - Голубой (#06B6D4)
- **white** - Белый (#FFFFFF)
- **black** - Черный (#000000)
- **gray** - Серый (#6B7280)
- **red** - Красный (#EF4444)
- **green** - Зеленый (#10B981)
- **blue** - Синий (#3B82F6)
- **yellow** - Желтый (#F59E0B)
- **purple** - Фиолетовый (#8B5CF6)
- **pink** - Розовый (#EC4899)
- **orange** - Оранжевый (#F97316)

Также поддерживаются кастомные цвета в формате CSS (например, `#FF6B6B`, `rgb(255, 107, 107)`, `hsl(0, 100%, 70%)`).
