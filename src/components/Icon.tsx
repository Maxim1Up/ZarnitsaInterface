import React, { useState, useEffect } from 'react';
import type { IconName, PredefinedColor, IconSize } from '../types/iconTypes';

export interface IconProps {
    name: IconName;
    color?: PredefinedColor | string;
    size?: IconSize;
    className?: string;
    onClick?: () => void;
}

const Icon: React.FC<IconProps> = ({
    name,
    color = 'currentColor',
    size = 'md',
    className = '',
    onClick
}) => {
    const [svgContent, setSvgContent] = useState<string | null>(null);
    const [viewBox, setViewBox] = useState<string>('0 0 24 24');
    const [isLoading, setIsLoading] = useState(false);

    const loadSvg = async (iconName: string) => {
        try {
            setIsLoading(true);
            const svgModule = await import(`../assets/icons/${iconName}.svg?raw`);
            const content = svgModule.default;

            const viewBoxMatch = content.match(/viewBox="([^"]*)"/);
            const extractedViewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 24 24';

            setSvgContent(content);
            setViewBox(extractedViewBox);
        } catch (error) {
            setSvgContent(null);
            setViewBox('0 0 24 24');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadSvg(name);
    }, [name]);

    const getColorClass = (colorValue: PredefinedColor | string): string => {
        const colorMap: Record<PredefinedColor, string> = {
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

        return colorMap[colorValue as PredefinedColor] || 'text-current';
    };

    const getSizeClass = (sizeValue: IconSize): string => {
        if (typeof sizeValue === 'string' && !sizeValue.includes('px') && !sizeValue.includes('%') && !sizeValue.includes('rem') && !sizeValue.includes('em')) {
            const sizeMap: Record<string, string> = {
                xs: 'w-3 h-3',
                sm: 'w-4 h-4',
                md: 'w-6 h-6',
                lg: 'w-8 h-8',
                xl: 'w-12 h-12',
                '2xl': 'w-16 h-16',
            };
            return sizeMap[sizeValue] || 'w-6 h-6';
        }

        return 'w-6 h-6'; // fallback для кастомных размеров
    };

    const getSizeStyle = (sizeValue: IconSize): React.CSSProperties => {
        if (typeof sizeValue === 'number') {
            return { width: `${sizeValue}px`, height: `${sizeValue}px` };
        }

        if (typeof sizeValue === 'string' && (sizeValue.includes('px') || sizeValue.includes('%') || sizeValue.includes('rem') || sizeValue.includes('em'))) {
            return { width: sizeValue, height: sizeValue };
        }

        return {};
    };

    const getCursorClass = (): string => {
        return onClick ? 'cursor-pointer' : 'cursor-default';
    };

    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    const renderIcon = () => {
        if (svgContent) {
            let content = svgContent.replace(/<svg[^>]*>|<\/svg>/g, '');
            content = content.replace(/fill="[^"]*"/g, 'fill="currentColor"');
            return (
                <g dangerouslySetInnerHTML={{ __html: content }} />
            );
        }

        if (isLoading) {
            return (
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            );
        }

        return null;
    };

    return (
        <svg
            className={`${getSizeClass(size)} ${getColorClass(color)} ${getCursorClass()} ${className}`}
            style={getSizeStyle(size)}
            onClick={handleClick}
            viewBox={viewBox}
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            {renderIcon()}
        </svg>
    );
};

export default Icon;