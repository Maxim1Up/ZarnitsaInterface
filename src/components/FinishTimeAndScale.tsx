import React from 'react';
import Scale from './Scale';
import type { ScaleDirection, ScaleColor } from '../types';

export interface FinishTimeAndScaleProps {
    /** Начальное время в формате "mm:ss" */
    initialTime: string;
    /** Текущее время в формате "mm:ss" */
    currentTime: string;
    /** Цвет для шкалы */
    color: ScaleColor;
    /** Направление заполнения шкалы */
    direction: ScaleDirection;
    /** Дополнительные CSS классы */
    className?: string;
    /** Высота шкалы */
    height?: number | string;
    /** Цвет фона шкалы */
    trackColor?: ScaleColor;
    /** Цвет слайдера */
    sliderColor?: ScaleColor;
    /** Цвет текста времени */
    textColor?: ScaleColor;
    /** Размер текста времени */
    textSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | number | string;
}

const FinishTimeAndScale: React.FC<FinishTimeAndScaleProps> = ({
    initialTime,
    currentTime,
    color,
    direction,
    className = '',
    height = 20,
    trackColor = 'gray',
    sliderColor = 'white',
    textColor = color,
    textSize = 'lg'
}) => {
    /**
     * Конвертирует время в формате "mm:ss" в секунды
     */
    const timeToSeconds = (timeString: string): number => {
        const [minutes, seconds] = timeString.split(':').map(Number);
        return minutes * 60 + seconds;
    };

    const secondsToTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const getTextColorClass = (colorValue: ScaleColor): string => {
        const colorMap: Record<string, string> = {
            primary: 'text-blue-500',
            secondary: 'text-gray-500',
            success: 'text-green-500',
            warning: 'text-yellow-500',
            error: 'text-red-500',
            info: 'text-cyan-500',
            white: 'text-white',
            black: 'text-black',
            gray: 'text-gray-500',
            red: 'text-red-500',
            green: 'text-green-500',
            blue: 'text-blue-500',
            yellow: 'text-yellow-500',
            purple: 'text-purple-500',
            pink: 'text-pink-500',
            orange: 'text-orange-500',
        };

        return colorMap[colorValue as string] || 'text-gray-500';
    };

    const getTextSizeClass = (sizeValue: string | number): string => {
        if (typeof sizeValue === 'number') {
            return '';
        }

        const sizeMap: Record<string, string> = {
            xs: 'text-xs',
            sm: 'text-sm',
            base: 'text-base',
            lg: 'text-lg',
            xl: 'text-xl',
            '2xl': 'text-2xl',
            '3xl': 'text-3xl',
            '4xl': 'text-4xl',
            '5xl': 'text-5xl',
            '6xl': 'text-6xl',
        };

        return sizeMap[sizeValue as string] || 'text-lg';
    };

    // Конвертируем время в секунды
    const initialSeconds = timeToSeconds(initialTime);
    const currentSeconds = timeToSeconds(currentTime);

    // Вычисляем прогресс (чем ближе к 0, тем больше заполнена шкала)
    const remainingTime = Math.max(0, currentSeconds);
    const progress = initialSeconds > 0 ? (initialSeconds - remainingTime) / initialSeconds : 0;
    const progressPercentage = Math.min(Math.max(progress * 100, 0), 100);

    // Вычисляем оставшееся время
    const remainingTimeString = secondsToTime(remainingTime);

    return (
        <div className={`finish-time-scale flex items-center gap-3 ${className}`}>
            {/* Оставшееся время слева от шкалы (для right-to-left) */}
            {direction === 'right-to-left' && (
                <div className={`font-bold min-w-[60px] text-left varsity-fallback ${getTextColorClass(textColor)} ${getTextSizeClass(textSize)}`}
                    style={{
                        textShadow: '2px 2px 0 white, -2px -2px 0 white, 2px -2px 0 white, -2px 2px 0 white, 0 2px 0 white, 0 -2px 0 white, 2px 0 0 white, -2px 0 0 white',
                        fontSize: typeof textSize === 'number' ? `${textSize}px` : undefined
                    }}>
                    {remainingTimeString}
                </div>
            )}

            {/* Шкала прогресса */}
            <div className="flex-1">
                <Scale
                    direction={direction}
                    color={color}
                    maxValue={100}
                    currentValue={progressPercentage}
                    height={height}
                    trackColor={trackColor}
                    sliderColor={sliderColor}
                    className="w-full"
                    trackBorder="2px solid rgb(63, 199, 84)"
                />
            </div>

            {/* Оставшееся время справа от шкалы (для left-to-right) */}
            {direction === 'left-to-right' && (
                <div className={`font-bold min-w-[60px] text-right varsity-fallback ${getTextColorClass(textColor)} ${getTextSizeClass(textSize)}`}
                    style={{
                        textShadow: '2px 2px 0 white, -2px -2px 0 white, 2px -2px 0 white, -2px 2px 0 white, 0 2px 0 white, 0 -2px 0 white, 2px 0 0 white, -2px 0 0 white',
                        fontSize: typeof textSize === 'number' ? `${textSize}px` : undefined
                    }}>
                    {remainingTimeString}
                </div>
            )}
        </div>
    );
};

export default FinishTimeAndScale;
