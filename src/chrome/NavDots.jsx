import { useEffect, useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function NavDots({ enabled, sectionIds }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    // Desktop only (hide on mobile)
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (isMobile) return;

    const triggers = sectionIds.map((id, i) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (self.isActive) setActive(i);
        },
      })
    );

    return () => triggers.forEach((t) => t.kill());
  }, [enabled, sectionIds]);

  if (!enabled) return null;

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-[70] hidden md:flex flex-col gap-4">
      {sectionIds.map((id, i) => (
        <button
          key={id}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
          className={[
            "w-3 h-3 rounded-full transition-all",
            i === active ? "bg-yellow-500 scale-150" : "bg-white/20 hover:bg-white/35",
          ].join(" ")}
          aria-label={`Go to section ${i + 1}`}
        />
      ))}
    </nav>
  );
}
