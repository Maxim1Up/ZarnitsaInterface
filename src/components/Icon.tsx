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

    const getColor = (colorValue: PredefinedColor | string): string => {
        const colorMap: Record<PredefinedColor, string> = {
            primary: '#3b82f6',
            secondary: '#6b7280',
            success: '#10b981',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#06b6d4',
            white: '#ffffff',
            black: '#000000',
            gray: '#6b7280',
            red: '#ef4444',
            green: '#10b981',
            blue: '#3b82f6',
            yellow: '#f59e0b',
            purple: '#8b5cf6',
            pink: '#ec4899',
            orange: '#f97316',
        };

        return colorMap[colorValue as PredefinedColor] || colorValue;
    };

    const getSize = (sizeValue: IconSize): string => {
        if (typeof sizeValue === 'number') {
            return `${sizeValue}px`;
        }

        if (typeof sizeValue === 'string' && !sizeValue.includes('px') && !sizeValue.includes('%') && !sizeValue.includes('rem') && !sizeValue.includes('em')) {
            const sizeMap: Record<string, string> = {
                xs: '12px',
                sm: '16px',
                md: '24px',
                lg: '32px',
                xl: '48px',
                '2xl': '64px',
            };
            return sizeMap[sizeValue] || sizeValue;
        }

        return sizeValue;
    };

    const iconStyle: React.CSSProperties = {
        width: getSize(size),
        height: getSize(size),
        color: getColor(color),
        cursor: onClick ? 'pointer' : 'default',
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
            style={iconStyle}
            className={className}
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