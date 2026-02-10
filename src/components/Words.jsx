import { useEffect, useRef } from "react";
import { Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeartHandshake, Sun, Anchor } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Words() {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const quoteMarks = el.querySelectorAll("[data-quote]");
    const headline = el.querySelector("[data-headline]");
    const cards = el.querySelectorAll("[data-card]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteMarks,
        { opacity: 0, y: 20, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 70%" },
        }
      );

      gsap.fromTo(
        headline,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 70%" },
        }
      );

      gsap.fromTo(
        cards,
        { opacity: 0, y: 50, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 65%" },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-3" ref={wrapRef} className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-70" />

      {/* Quote watermark(s) */}
      <div className="absolute inset-0 pointer-events-none flex items-start justify-center pt-10 md:pt-16">
        <Quote data-quote className="w-20 h-20 md:w-28 md:h-28 text-yellow-500/20" />
      </div>
      <div className="absolute inset-0 pointer-events-none">
        <Quote data-quote className="absolute -top-6 left-6 w-24 h-24 text-white/5 rotate-12" />
        <Quote data-quote className="absolute top-10 right-10 w-28 h-28 text-yellow-500/10 -rotate-12" />
      </div>

      <div className="mt-40 relative z-10 max-w-5xl w-full">
        <div className="space-y-14">
          <h3
            data-headline
            className="serif text-3xl md:text-5xl lg:text-7xl text-center leading-tight text-gray-200"
          >
            "You have a way of making{" "}
            <span className="bg-gradient-to-r from-yellow-100 via-yellow-500 to-yellow-100 bg-clip-text text-transparent">
              complex things
            </span>{" "}
            feel simple, and heavy things feel light".
          </h3>

          <div className="mt-20 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Feature Icon={HeartHandshake} title="Authenticity" desc="Real in a world of pretense" />
            <Feature Icon={Sun} title="Radiance" desc="Energy that elevates others" />
            <Feature Icon={Anchor} title="Steadfast" desc="Present in every season" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({ Icon, title, desc }) {
  return (
    <div data-card className="text-center p-6">
      <div className="w-14 h-14 rounded-full mx-auto mb-4 border border-white/10 bg-white/5 flex items-center justify-center">
        <Icon className="w-7 h-7 text-yellow-500" />
      </div>
      <h4 className="text-xl mb-1 text-white">{title}</h4>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
