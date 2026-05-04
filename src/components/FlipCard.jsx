import { useRef, useEffect, useState } from 'react';

export default function FlipCard({ value, label }) {
  const prevValue = useRef(value);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (prevValue.current !== value) {
      setAnimKey(k => k + 1);
      prevValue.current = value;
    }
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-3 sm:gap-4">
      {/* Card */}
      <div
        className="relative"
        role="timer"
        aria-label={`${parseInt(value, 10)} ${label.toLowerCase()}`}
      >
        {/* Card body */}
        <div
          key={animKey}
          className="
            relative flex items-center justify-center
            w-[72px] h-[68px]
            sm:w-[100px] sm:h-[96px]
            md:w-[130px] md:h-[124px]
            lg:w-[148px] lg:h-[142px]
            rounded-lg overflow-hidden
            flip-animate
          "
          style={{ boxShadow: '0 6px 0 0 hsl(234, 26%, 18%)' }}
        >
          {/* Top half */}
          <div
            className="absolute top-0 left-0 right-0 h-[50%] flex items-end justify-center overflow-hidden rounded-t-lg"
            style={{ backgroundColor: 'hsl(236, 21%, 26%)' }}
          >
            <span
              className="
                text-pink-accent font-bold leading-none select-none
                text-[2rem] sm:text-[2.8rem] md:text-[3.8rem] lg:text-[4.8rem]
              "
              style={{ marginBottom: '-0.07em' }}
              aria-hidden="true"
            >
              {value}
            </span>
          </div>

          {/* Hairline divider */}
          <div
            className="absolute left-0 right-0 z-10"
            style={{ top: '50%', height: '2px', backgroundColor: 'hsl(234, 17%, 12%)' }}
          />

          {/* Bottom half — slightly darker for depth */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[50%] flex items-start justify-center overflow-hidden rounded-b-lg"
            style={{ backgroundColor: 'hsl(236, 21%, 22%)' }}
          >
            <span
              className="
                text-pink-accent font-bold leading-none select-none
                text-[2rem] sm:text-[2.8rem] md:text-[3.8rem] lg:text-[4.8rem]
              "
              style={{ marginTop: '-0.07em' }}
              aria-hidden="true"
            >
              {value}
            </span>
          </div>
        </div>

        {/* Notch circles on dividing line */}
        <div className="flip-notch-left" aria-hidden="true" />
        <div className="flip-notch-right" aria-hidden="true" />
      </div>

      {/* Label */}
      <span
        className="
          text-lavender-300 font-bold uppercase select-none
          tracking-[0.2em] sm:tracking-[0.25em]
          text-[0.45rem] sm:text-[0.55rem] md:text-[0.65rem] lg:text-[0.7rem]
        "
      >
        {label}
      </span>
    </div>
  );
}
