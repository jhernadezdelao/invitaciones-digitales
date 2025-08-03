
import React, { useState, useEffect } from 'react';

interface CountdownTimerProps {
    targetDate: string;
    className?: string;
    labelClassName?: string;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate, className, labelClassName }) => {
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft: Record<string, number> = {};
        if (difference > 0) {
            timeLeft = {
                días: Math.floor(difference / (1000 * 60 * 60 * 24)),
                horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutos: Math.floor((difference / 1000 / 60) % 60),
                segundos: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => setTimeLeft(calculateTimeLeft()), 1000);
        return () => clearTimeout(timer);
    });
    
    if (Object.keys(timeLeft).length === 0) return null;

    return (
        <div className="flex justify-center space-x-4 md:space-x-8">
            {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="text-center transition-opacity duration-500" style={{animation: 'fadeIn .5s ease-in-out'}}>
                    <div className={className}>{String(value).padStart(2, '0')}</div>
                    <div className={labelClassName}>{unit}</div>
                </div>
            ))}
        </div>
    );
};
