import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Finale() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll("[data-finale]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
          scrollTrigger: { trigger: el, start: "top 70%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-4" ref={ref} className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/20 via-transparent to-transparent" />

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p data-finale className="text-yellow-500/80 tracking-[0.5em] text-xs uppercase mb-8">
          Dedicated To
        </p>

        <h2 data-finale className="serif text-6xl md:text-8xl lg:text-9xl font-light mb-8">
          <span className="goodness-shimmer bg-gradient-to-r from-yellow-100 via-yellow-500 to-yellow-100 bg-clip-text text-transparent">
            GOODNESS
          </span>
        </h2>

        <div data-finale className="w-28 h-px bg-gradient-to-r from-transparent via-yellow-500 to-transparent mx-auto mb-8" />

        <p data-finale className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto">
          Thank you for being exactly who you are. The world is undeniably better with you in it.
        </p>

        <div data-finale className="mt-16 flex justify-center">
          <button
            className="px-8 py-4 rounded-full bg-yellow-600/20 border border-yellow-500/40 text-yellow-300 hover:bg-yellow-500/25 transition-all duration-300 backdrop-blur-xl"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <span className="inline-flex items-center gap-2">
              <ArrowUp className="w-4 h-4" />
              Begin Again
            </span>
          </button>
        </div>

        <div data-finale className="mt-14 text-[11px] text-gray-600 uppercase tracking-[0.35em]">
          Crafted with admiration • {new Date().getFullYear()}
        </div>
      </div>
    </section>
  );
}
