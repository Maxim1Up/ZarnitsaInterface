export type IconName = string;

export type PredefinedColor = 
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'white'
  | 'black'
  | 'gray'
  | 'red'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'purple'
  | 'pink'
  | 'orange';

export type IconSize = 
  | 'xs'    // 12px
  | 'sm'    // 16px
  | 'md'    // 24px
  | 'lg'    // 32px
  | 'xl'    // 48px
  | '2xl'   // 64px
  | number  // Кастомный размер в пикселях
  | string; // Кастомный размер (например, '2rem', '100%')

export type ScaleDirection = 'left-to-right' | 'right-to-left';

export type ScaleColor = PredefinedColor | string;