import { useMemo } from 'react';
import { useCountdown } from './hooks/useCountdown';
import FlipCard from './components/FlipCard';
import SocialFooter from './components/SocialFooter';

export default function App() {
  const targetDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d;
  }, []);

  const { days, hours, minutes, seconds, raw } = useCountdown(targetDate);

  const ariaLive = `${raw.days} days, ${raw.hours} hours, ${raw.minutes} minutes, and ${raw.seconds} seconds remaining until launch.`;

  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: 'hsl(235, 16%, 14%)' }}
    >
      {/* ── Stars background ──────────────────────────── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/bg-stars.svg)',
          backgroundRepeat: 'repeat',
          backgroundSize: 'auto',
          backgroundPosition: 'top center',
        }}
        aria-hidden="true"
      />

      {/* ── Main content ─────────────────────────────── */}
      <main className="relative z-10 flex flex-col items-center flex-1 pt-16 sm:pt-20 md:pt-24 px-4">
        <h1
          className="
            text-white uppercase font-bold text-center
            tracking-[0.3em] sm:tracking-[0.35em]
            text-xs sm:text-sm md:text-base lg:text-lg
            mb-14 sm:mb-16 md:mb-20
          "
        >
          We&#39;re Launching Soon
        </h1>

        {/* Screen reader live region */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {ariaLive}
        </p>

        {/* Timer cards */}
        <section
          className="flex items-start gap-3 sm:gap-5 md:gap-6 lg:gap-8"
          aria-label="Launch countdown timer"
        >
          <FlipCard value={days}    label="DAYS"    />
          <FlipCard value={hours}   label="HOURS"   />
          <FlipCard value={minutes} label="MINUTES" />
          <FlipCard value={seconds} label="SECONDS" />
        </section>
      </main>

      {/* ── Hills + social footer ─────────────────────── */}
      <div className="relative z-10 mt-auto w-full">
        {/* Social footer sits just above the hills */}
        <div className="relative z-20 flex items-center justify-center gap-8 pb-8 sm:pb-10 pt-6">
          <SocialFooter />
        </div>

        {/* Hills */}
        <div
          className="w-full"
          aria-hidden="true"
          style={{
            backgroundImage: 'url(/pattern-hills.svg)',
            backgroundRepeat: 'no-repeat',
            backgroundSize: '100% 100%',
            height: 'clamp(130px, 20vw, 240px)',
          }}
        />
      </div>
    </div>
  );
}
