import React, { useEffect, useState } from 'react';
import Star from './Star';

const CountdownTimer: React.FC = () => {
    const [secondsLeft, setSecondsLeft] = useState({ min: 15, sec: 0 });


    useEffect(() => {
        if (secondsLeft.min === 0 && secondsLeft.sec === 0) {
            return;
        }
        const timerId = setInterval(() => {
            setSecondsLeft(prev => {
                const allTime = prev.min * 60 + prev.sec - 1;
                if (allTime <= 0) return { min: 0, sec: 0 };
                return { min: Math.floor(allTime / 60), sec: allTime % 60 };
            });
        }, 1000);

        return () => clearInterval(timerId);
    }, [secondsLeft]);

    if (secondsLeft.min === 0 && secondsLeft.sec === 0) {
        return null;
    }
    const totalSeconds = secondsLeft.min * 60 + secondsLeft.sec;
    return (
        <header className="bg-[#1d5b43] w-full h-[103px] py-2 flex justify-center items-center sticky top-0 z-10 gap-1 flex-col">
            <p className="font-sans font-semibold text-[24px] leading-[130%] text-center text-white">
                Успейте открыть пробную неделю
            </p>
            <div className="flex items-center gap-2 w-[180px] justify-between">
                <Star time={totalSeconds} />
                <time className="flex flex-row font-sans text-[40px] font-bold leading-[110%] text-[#fb0] uppercase text-center">
                    <span className='flex flex-col items-center w-[65px] text-center'>{secondsLeft.min} </span>
                    :
                    <span className='flex flex-col items-center w-[65px] text-center '>{secondsLeft.sec}</span>
                </time>
                <Star time={totalSeconds} />
            </div>
        </header>
    );
};

export default CountdownTimer;