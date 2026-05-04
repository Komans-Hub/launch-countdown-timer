import { useState, useEffect } from 'react';

/**
 * Calculates the time remaining from now until the target date.
 * @param {Date} targetDate
 * @returns {{ days, hours, minutes, seconds }}
 */
function getTimeLeft(targetDate) {
  const total = Math.max(0, targetDate - Date.now());
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours   = Math.floor((total / 1000 / 60 / 60) % 24);
  const days    = Math.floor(total / 1000 / 60 / 60 / 24);
  return { days, hours, minutes, seconds };
}

/**
 * Returns a live-updating countdown to the provided targetDate.
 * Each value is padded to 2 digits (e.g. "08", "03").
 */
export function useCountdown(targetDate) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetDate));

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(targetDate));
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const pad = (n) => String(n).padStart(2, '0');

  return {
    days:    pad(timeLeft.days),
    hours:   pad(timeLeft.hours),
    minutes: pad(timeLeft.minutes),
    seconds: pad(timeLeft.seconds),
    raw: timeLeft,
  };
}
