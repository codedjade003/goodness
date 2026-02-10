import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmberBackground from "../chrome/AmberBackground";
import CustomCursor from "../chrome/CustomCursor";
import ProgressBar from "../chrome/ProgressBar";
import NavDots from "../chrome/NavDots";
import IntroOverlay from "../chrome/IntroOverlay";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceChrome({ children }) {
  const [introDone, setIntroDone] = useState(false);
  const contentRef = useRef(null);

  // Fade main content in after intro
  useEffect(() => {
    if (!introDone || !contentRef.current) return;

    gsap.set(contentRef.current, { opacity: 0, y: 10 });
    gsap.to(contentRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power2.out",
      onComplete: () => {
        ScrollTrigger.refresh(); // ensure progress bar + triggers sync
      },
    });
  }, [introDone]);

  return (
    <div className="relative">
      <AmberBackground enabled={introDone} />
      <ProgressBar enabled={introDone} />
      <NavDots enabled={introDone} sectionIds={["section-0","section-1","section-2","section-3","section-4"]} />
      <CustomCursor enabled={introDone} />

      {!introDone && <IntroOverlay onFinish={() => setIntroDone(true)} />}

      <div ref={contentRef} style={{ opacity: 0 }}>
        {children}
      </div>
    </div>
  );
}

function closest(arr, value) {
  if (!arr.length) return value;
  let best = arr[0];
  let dist = Math.abs(value - best);
  for (const a of arr) {
    const d = Math.abs(value - a);
    if (d < dist) {
      dist = d;
      best = a;
    }
  }
  return best;
}
