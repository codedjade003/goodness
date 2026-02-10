import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function IntroOverlay({ onFinish }) {
  const ref = useRef(null);
  const [line, setLine] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      onFinish();
      return;
    }

    if (!started) return;

    const text = "Loading a small celebration…";
    let i = 0;

    const timer = setInterval(() => {
      i += 1;
      setLine(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 28);

    const totalTime = text.length * 28 + 650;

    const timeout = setTimeout(() => {
      const el = ref.current;
      if (!el) return;

      gsap.to(el, {
        opacity: 0,
        duration: 0.75,
        ease: "power2.out",
        onComplete: onFinish,
      });
    }, totalTime);

    return () => {
      clearInterval(timer);
      clearTimeout(timeout);
    };
  }, [started, onFinish]);

  const requestFullscreen = async () => {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // ignore if blocked
    }
  };

  const begin = async () => {
    await requestFullscreen();   // best-effort
    setStarted(true);
  };

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center px-6"
      onClick={!started ? begin : undefined}
    >
      <div className="text-center max-w-3xl select-none">
        {/* bigger intro (about 4x the visual weight) */}
        <p className="text-yellow-500/80 tracking-[0.55em] text-xs md:text-sm uppercase mb-8">
          A Celebration of
        </p>

        <div className="serif font-light text-6xl md:text-8xl lg:text-9xl mb-8">
          <span className="goodness-shimmer">GOODNESS</span>
        </div>

        {!started ? (
          <button
            className="px-8 py-4 rounded-full border border-yellow-500/40 bg-white/5 backdrop-blur-xl text-yellow-300 hover:bg-yellow-500/10 transition"
          >
            Tap to begin (fullscreen)
          </button>
        ) : (
          <div className="text-gray-300 md:text-lg font-light">
            <span>{line}</span>
            <span className="inline-block w-2 ml-1 bg-yellow-500/80 align-middle animate-pulse">
              &nbsp;
            </span>
          </div>
        )}

        <div className="mt-12 w-72 h-px bg-gradient-to-r from-transparent via-yellow-500/70 to-transparent mx-auto" />
      </div>
    </div>
  );
}
