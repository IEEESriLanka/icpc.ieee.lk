'use client';

import { useState, useEffect } from 'react';
import { ClockIcon, TrophyIcon } from '@heroicons/react/24/outline';

// 6 December 2026, 10:00 AM Asia/Colombo (Sri Lanka Standard Time, UTC+05:30)
const TARGET_ISO = '2026-12-06T10:00:00+05:30';
const TARGET_TIMESTAMP = new Date(TARGET_ISO).getTime();

function calculateTimeRemaining() {
  const diff = TARGET_TIMESTAMP - Date.now();

  if (diff <= 0) {
    return {
      total: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    total: diff,
    days,
    hours,
    minutes,
    seconds,
    isStarted: false,
  };
}

function formatUnit(value) {
  return String(value).padStart(2, '0');
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      setTimeLeft(calculateTimeRemaining());
    };

    updateCountdown();

    const intervalId = setInterval(updateCountdown, 1000);

    // Recalculate immediately when the tab regains focus to prevent timer drift
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        updateCountdown();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const units = [
    { label: 'Days', value: timeLeft ? formatUnit(timeLeft.days) : '--' },
    { label: 'Hours', value: timeLeft ? formatUnit(timeLeft.hours) : '--' },
    { label: 'Minutes', value: timeLeft ? formatUnit(timeLeft.minutes) : '--' },
    { label: 'Seconds', value: timeLeft ? formatUnit(timeLeft.seconds) : '--' },
  ];

  const isStarted = timeLeft?.isStarted ?? false;

  if (isStarted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full max-w-2xl mx-auto bg-white/10 backdrop-blur-md border border-[#FDBC1D]/50 rounded-2xl px-5 py-4 sm:px-8 sm:py-6 shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-[#FDBC1D] rounded-xl shadow-lg shrink-0">
            <TrophyIcon className="w-7 h-7 text-[#143C68]" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#FDBC1D] tracking-tight">
              The Competition Has Started!
            </p>
            <p className="text-xs sm:text-sm text-white/90 font-medium">
              ICPC Sri Lanka 2026 Regional Onsite Round is now underway.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label="ICPC Sri Lanka 2026 Competition Countdown"
      className="w-full max-w-3xl mx-auto px-2 sm:px-0"
    >
      <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1 sm:px-4 sm:py-1.5 mb-3 sm:mb-4">
        <span className="w-2 h-2 rounded-full bg-[#FDBC1D] animate-pulse"></span>
        <ClockIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FDBC1D]" />
        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white">
          Competition Starts In
        </span>
      </div>

      <div
        role="timer"
        aria-live="off"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 max-w-2xl md:max-w-3xl mx-auto"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="bg-[#0e2d50]/70 backdrop-blur-md border border-[#FDBC1D]/40 hover:border-[#FDBC1D] rounded-xl sm:rounded-2xl px-3 py-3 sm:px-4 sm:py-4 shadow-xl transition-all duration-300"
          >
            <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FDBC1D] tabular-nums tracking-tight leading-none mb-1 drop-shadow-sm">
              {unit.value}
            </div>
            <div className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white/90">
              {unit.label}
            </div>
          </div>
        ))}
      </div>

      {/*<p className="text-xs sm:text-sm text-white/80 font-medium mt-2.5 sm:mt-3">
        6 December 2026 · 10:00 AM{' '}
        <span className="text-[#FDBC1D]/95 font-semibold">(Asia/Colombo, UTC+5:30)</span>
      </p>*/}
    </div>
  );
}
