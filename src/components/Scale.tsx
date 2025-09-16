import React from 'react';
import type { ScaleDirection, ScaleColor } from '../types';

export interface ScaleProps {
    direction: ScaleDirection;
    color: ScaleColor;
    maxValue: number;
    currentValue: number;
    className?: string;
    height?: number | string;
    borderRadius?: number | string;
    trackColor?: ScaleColor;
    trackBorder?: string;
    sliderColor?: ScaleColor;
    sliderBorder?: string;
}

const Scale: React.FC<ScaleProps> = ({
    direction,
    color,
    maxValue,
    currentValue,
    className = '',
    height = 20,
    borderRadius = 4,
    trackColor = 'gray',
    trackBorder = 'none',
    sliderColor = 'white',
    sliderBorder = '2px solid rgb(63, 199, 84)'
}) => {
    const getColorClass = (colorValue: ScaleColor): string => {
        const colorMap: Record<string, string> = {
            primary: 'bg-blue-500',
            secondary: 'bg-gray-500',
            success: 'bg-green-500',
            warning: 'bg-yellow-500',
            error: 'bg-red-500',
            info: 'bg-cyan-500',
            white: 'bg-white',
            black: 'bg-black',
            gray: 'bg-gray-500',
            red: 'bg-red-500',
            green: 'bg-green-500',
            blue: 'bg-blue-500',
            yellow: 'bg-yellow-500',
            purple: 'bg-purple-500',
            pink: 'bg-pink-500',
            orange: 'bg-orange-500',
        };

        return colorMap[colorValue as string] || 'bg-gray-500';
    };

    const progressPercentage = Math.min((currentValue / maxValue) * 100, 100);
    const isLeftToRight = direction === 'left-to-right';

    const heightValue = typeof height === 'number' ? `${height}px` : height;
    const borderRadiusValue = typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius;

    return (
        <div
            className={`relative w-full ${className}`}
            style={{
                '--scale-height': heightValue,
                '--scale-border-radius': borderRadiusValue,
                paddingTop: 'calc(var(--scale-height) * 0.3)',
                paddingBottom: 'calc(var(--scale-height) * 0.3)'
            } as React.CSSProperties}
        >
            {/* Слайдер по центру шкалы, выходящий за границы */}
            <div
                className={`absolute ${getColorClass(sliderColor)} rounded-sm z-10`}
                style={{
                    left: isLeftToRight ? `${progressPercentage}%` : `${100 - progressPercentage}%`,
                    transform: 'translate(-50%, -50%)',
                    top: 'calc(var(--scale-height) * 0.5 + var(--scale-height) * 0.3)',
                    width: 'calc(var(--scale-height) * 0.4)',
                    height: 'calc(var(--scale-height) * 1.6)',
                    minWidth: '8px',
                    minHeight: '12px',
                    border: sliderBorder
                }}
            />

            {/* Шкала */}
            <div
                className={`relative w-full ${getColorClass(trackColor)} overflow-hidden`}
                style={{
                    height: heightValue,
                    borderRadius: 'var(--scale-border-radius)',
                    border: trackBorder
                }}
            >
                <div
                    className={`absolute top-0 h-full ${getColorClass(color)} transition-all duration-300 ease-in-out ${isLeftToRight ? 'left-0' : 'right-0'
                        }`}
                    style={{
                        width: `${progressPercentage}%`,
                        borderRadius: 'var(--scale-border-radius)'
                    }}
                />
            </div>
        </div>
    );
};

export default Scale;