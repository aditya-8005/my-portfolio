import { useState } from "react";

export default function Preloader({ onComplete }) {
  const [hasStarted, setHasStarted] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const startCinematic = () => {
    setHasStarted(true);
  };

  const handleVideoEnd = () => {
    setIsFading(true);

    setTimeout(() => {
      onComplete();
    }, 1000);
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black transition-opacity duration-1000 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {!hasStarted ? (
        <div
          onClick={startCinematic}
          className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-[#0a0d14] to-[#050608]"
        >
          {/* Frost Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.25)_0%,transparent_60%)] animate-pulse" />

          <div className="relative z-10 text-center">
            <h2 className="mb-4 text-sm uppercase tracking-[0.4em] text-cyan-400/70">
              System Initialized
            </h2>
<h1 className="font-cinzel text-6xl font-black uppercase tracking-[0.25em] text-transparent bg-gradient-to-b from-white via-slate-300 to-slate-600 bg-clip-text drop-shadow-[0_4px_8px_rgba(255,255,255,0.25)]">
  ⚔ Click To Enter ⚔
</h1>

            <p className="mt-4 text-sm text-gray-400">
              Launch Portfolio
            </p>
          </div>
        </div>
      ) : (
        <>
          <video
            src="/axe-cinematic.mp4"
            autoPlay
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
            onEnded={handleVideoEnd}
          />

          {/* Optional Skip Button */}
          <button
            onClick={handleVideoEnd}
            className="absolute bottom-8 right-8 rounded border border-gray-700 bg-black/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-gray-300 transition hover:border-cyan-400 hover:text-cyan-400"
          >
            Skip Intro
          </button>
        </>
      )}
    </div>
  );
}