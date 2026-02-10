import { useEffect, useRef } from "react";

export default function CustomCursor({ enabled }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || prefersReducedMotion) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let x = 0, y = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      ring.style.left = `${x - 10}px`;
      ring.style.top = `${y - 10}px`;
      dot.style.left = `${x - 2}px`;
      dot.style.top = `${y - 2}px`;
    };

    document.documentElement.classList.add("custom-cursor");
    document.addEventListener("mousemove", move);

    const hoverables = "a, button, [data-cursor='hover']";
    const onEnter = () => {
      ring.style.transform = "scale(2)";
      ring.style.borderColor = "#f5e6c8";
    };
    const onLeave = () => {
      ring.style.transform = "scale(1)";
      ring.style.borderColor = "#d4af37";
    };

    document.querySelectorAll(hoverables).forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      document.documentElement.classList.remove("custom-cursor");
      document.removeEventListener("mousemove", move);
      document.querySelectorAll(hoverables).forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor-ring hidden md:block fixed z-[2147483647] pointer-events-none w-5 h-5 rounded-full border-2 border-yellow-500 mix-blend-difference transition-transform duration-150"
      />
      <div
        ref={dotRef}
        className="custom-cursor-dot hidden md:block fixed z-[2147483647] pointer-events-none w-1 h-1 rounded-full bg-yellow-500"
      />
    </>
  );
}
