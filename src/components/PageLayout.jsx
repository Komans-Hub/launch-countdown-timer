
export default function PageLayout({ children }) {
  return (
    <div
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: 'hsl(235, 16%, 14%)' }}
    >
      {/* Stars background */}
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

      {/* Main content: heading + children (timer + social footer) */}
      <main className="relative z-10 flex flex-col items-center flex-1 pt-16 sm:pt-20 md:pt-24 px-6">
        <h1
          className="
            text-white uppercase font-bold text-center
            tracking-[0.25em] sm:tracking-[0.3em]
            text-sm sm:text-base md:text-lg
            mb-14 sm:mb-16 md:mb-20
          "
        >
          We&#39;re Launching Soon
        </h1>

        {children}
      </main>

      {/* Hills at the very bottom, with social footer sitting over it */}
      <div
        className="relative z-10 w-full mt-auto"
        style={{ minHeight: 'clamp(140px, 22vw, 260px)' }}
        aria-hidden="true"
      >
        <img
          src="/pattern-hills.svg"
          alt=""
          className="absolute bottom-0 left-0 w-full h-full object-fill"
        />
      </div>
    </div>
  );
}
