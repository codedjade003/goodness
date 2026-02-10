import { useEffect, useRef } from "react";

export default function CustomCursor({ enabled = true }) {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const hasMovedRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("custom-cursor");
      return;
    }

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    // 🔥 ALWAYS hide the system cursor on desktop once enabled
    document.documentElement.classList.add("custom-cursor");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return; // keep cursor hidden, just skip animation

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return; // keep cursor hidden, just skip animation

    // Start hidden so it doesn't appear at (0,0) / top corner
    ring.style.opacity = "0";
    dot.style.opacity = "0";

    const move = (e) => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";

      const x = e.clientX;
      const y = e.clientY;

      ring.style.left = `${x - 10}px`;
      ring.style.top = `${y - 10}px`;
      dot.style.left = `${x - 2}px`;
      dot.style.top = `${y - 2}px`;
    };

    document.addEventListener("mousemove", move, { passive: true });

    const hoverables = "a, button, [data-cursor='hover']";
    const onEnter = () => {
      ring.style.transform = "scale(2)";
      ring.style.borderColor = "#f5e6c8";
    };
    const onLeave = () => {
      ring.style.transform = "scale(1)";
      ring.style.borderColor = "#d4af37";
    };

    // Event delegation (works for modals/portals too)
    const onPointerOver = (e) => {
      if (e.target?.closest?.(hoverables)) onEnter();
    };
    const onPointerOut = (e) => {
      if (e.target?.closest?.(hoverables)) onLeave();
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });

    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.documentElement.classList.remove("custom-cursor");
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
