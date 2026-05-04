import { useMemo } from 'react';
import FlipCard from './FlipCard';
import { useCountdown } from '../hooks/useCountdown';

/**
 * CountdownTimer — computes the target date (14 days from mount)
 * and renders the four FlipCards with live values.
 */
export default function CountdownTimer() {
  // Fix the target date on first render so it doesn't drift
  const targetDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d;
  }, []);

  const { days, hours, minutes, seconds, raw } = useCountdown(targetDate);

  // Screen-reader live region text
  const ariaLive = `${raw.days} days, ${raw.hours} hours, ${raw.minutes} minutes, and ${raw.seconds} seconds remaining.`;

  return (
    <section
      className="flex flex-col items-center gap-4 sm:gap-6"
      aria-label="Launch countdown"
    >
      {/* Accessible live region for screen readers */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {ariaLive}
      </p>

      {/* Cards row */}
      <div className="flex items-start gap-3 sm:gap-4 md:gap-6 lg:gap-8">
        <FlipCard value={days}    label="DAYS"    />
        <FlipCard value={hours}   label="HOURS"   />
        <FlipCard value={minutes} label="MINUTES" />
        <FlipCard value={seconds} label="SECONDS" />
      </div>
    </section>
  );
}
