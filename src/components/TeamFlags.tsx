import React from 'react';
import Icon from './Icon';
import type { PredefinedColor, IconSize } from '../types/iconTypes';

export interface TeamFlagsProps {
    team1Score: number;
    team2Score: number;
    team1Color: PredefinedColor | string;
    team2Color: PredefinedColor | string;
    size?: IconSize;
    className?: string;
}

const TeamFlags: React.FC<TeamFlagsProps> = ({
    team1Score,
    team2Score,
    team1Color,
    team2Color,
    size = 'lg',
    className = ''
}) => {
    const totalFlags = 3;

    // Определяем, сколько флагов нужно окрасить для каждой команды
    const team1Flags = Math.min(team1Score, totalFlags);
    const team2Flags = Math.min(team2Score, totalFlags);

    // Создаем массив флагов
    const flags = Array.from({ length: totalFlags }, (_, flagIndex) => {
        let flagColor = 'gray'; // Цвет по умолчанию для неокрашенных флагов
        let isTeam1 = false;
        let isTeam2 = false;

        // Определяем цвет флага в зависимости от очков команд
        if (flagIndex < team1Flags) {
            flagColor = team1Color;
            isTeam1 = true;
        } else if (flagIndex >= totalFlags - team2Flags) {
            flagColor = team2Color;
            isTeam2 = true;
        }

        return {
            id: flagIndex,
            color: flagColor,
            isTeam1,
            isTeam2,
            isNeutral: !isTeam1 && !isTeam2
        };
    });

    return (
        <div className={`flex items-center justify-center gap-2 ${className}`}>
            {flags.map((flag) => (
                <div
                    key={flag.id}
                    className={`transition-colors duration-300 ${flag.isNeutral
                        ? 'opacity-30'
                        : 'opacity-100'
                        }`}
                >
                    <Icon
                        name="flag"
                        color={flag.color}
                        size={size}
                        className="drop-shadow-sm"
                    />
                </div>
            ))}
        </div>
    );
};

export default TeamFlags;
