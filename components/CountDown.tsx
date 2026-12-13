// components/CountdownTimer.tsx
'use client';

import { calculateTimeLeft } from '@/utils/stringUtils';
import { useEffect, useState } from 'react';


interface CountdownTimerProps {
  expiryDate: string; // example: '2025-04-10'
}

const CountdownTimer = ({ expiryDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(expiryDate));

  useEffect(() => {
    const interval = setInterval(() => {
      const updatedTimeLeft = calculateTimeLeft(expiryDate);
      setTimeLeft(updatedTimeLeft);

      if (!updatedTimeLeft) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiryDate]);

  if (!timeLeft) {
    return <span className="flex justify-end items-center bg-slate-800 gap-2 px-2 py-1 rounded-b-[15px] text-red-500 text-sm font-bold">EXPIRED</span>;
  }

  const { days, hours, minutes, seconds } = timeLeft;

  return (
    <span className={`flex justify-end items-center bg-slate-800 gap-2 px-2 py-1 rounded-b-[15px] ${days>1 ? 'text-green-600' : days==1 ? 'text-yellow-600' : 'text-red-500'}`}>
        <p className='text-xs font-medium opacity-90 leading-[17.5px] text-gray-400'>TIME LEFT</p>
      <p className='text-sm font-bold'>{days}D {hours}H {minutes}M {seconds}S</p>
    </span>
  );
};

export default CountdownTimer;
