import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function ProgressBar({ enabled }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const bar = ref.current;
    gsap.set(bar, { width: "0%" });

    const tween = gsap.to(bar, {
      width: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.25,
      },
    });

    // Make sure it calculates correctly after intro layout changes
    ScrollTrigger.refresh();

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none">
      <div
        ref={ref}
        className="h-1 w-0 bg-gradient-to-r from-yellow-700 via-yellow-300 to-yellow-700"
      />
    </div>
  );
}
