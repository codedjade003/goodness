import { createPortal } from "react-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memories as allMemories } from "../lib/memories";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const REVEAL_COUNT = 15;
  const preview = useMemo(() => allMemories.slice(0, REVEAL_COUNT), []);

  const gridRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  // ✅ body class toggle MUST be inside component
  useEffect(() => {
    document.body.classList.toggle("modal-open", isModalOpen);
    return () => document.body.classList.remove("modal-open");
  }, [isModalOpen]);

  // Reveal animation (preview tiles only)
  useEffect(() => {
    if (!gridRef.current) return;

    const tiles = gridRef.current.querySelectorAll("[data-tile]");
    gsap.set(tiles, { opacity: 0, y: 40, scale: 0.98 });

    const ctx = gsap.context(() => {
      tiles.forEach((tile, i) => {
        gsap.to(tile, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.03,
          scrollTrigger: {
            trigger: tile,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, gridRef);

    return () => ctx.revert();
  }, [preview.length]);

  const layout = useMemo(() => {
    const pattern = [
      "col-span-2 row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
      "col-span-2 row-span-1",
      "col-span-1 row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
      "col-span-2 row-span-2",
      "col-span-1 row-span-1",
      "col-span-2 row-span-1",
      "col-span-1 row-span-1",
      "col-span-1 row-span-2",
      "col-span-1 row-span-1",
      "col-span-1 row-span-1",
      "col-span-2 row-span-1",
    ];
    return preview.map((_, i) => pattern[i % pattern.length]);
  }, [preview]);

  return (
    <section id="section-2" className="relative min-h-screen py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />
      <div className="absolute -top-24 left-10 w-80 h-80 rounded-full bg-yellow-500/10 blur-3xl" />
      <div className="absolute -bottom-24 right-10 w-96 h-96 rounded-full bg-yellow-600/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="serif text-5xl md:text-7xl mb-4 bg-gradient-to-r from-yellow-100 via-yellow-500 to-yellow-100 bg-clip-text text-transparent">
            Visual Echoes
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A messy little wall of moments. Some loud. Some soft. All yours.
          </p>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-6 auto-rows-[120px] md:auto-rows-[140px] gap-4 md:gap-6"
        >
          {preview.map((m, i) => (
            <button
              key={m.id}
              data-tile
              onClick={() => {
                setIsModalOpen(true);
                setActiveIndex(allMemories.findIndex((x) => x.id === m.id));
              }}
              className={[
                "glass glass-shimmer glass-glow group relative overflow-hidden rounded-2xl border border-white/10",
                "bg-white/5 backdrop-blur-xl",
                "shadow-[0_25px_60px_-30px_rgba(0,0,0,0.9)]",
                "transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.02]",
                layout[i],
              ].join(" ")}
              aria-label={`Open memory ${m.id}`}
            >
              <MediaTile memory={m} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                <span className="text-[11px] text-yellow-500 uppercase tracking-[0.25em]">
                  #{String(m.id).padStart(2, "0")}
                </span>
              </div>
              <div className="absolute -inset-20 rotate-12 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
            </button>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <MagneticButton
            onClick={() => {
              setIsModalOpen(true);
              setActiveIndex(0);
            }}
          >
            View more memories
          </MagneticButton>
        </div>
      </div>

      {isModalOpen && (
        <GalleryModal
          memories={allMemories}
          activeIndex={activeIndex ?? 0}
          onChangeActive={setActiveIndex}
          onClose={() => {
            setIsModalOpen(false);
            setActiveIndex(null);
          }}
        />
      )}
    </section>
  );
}

function MediaTile({ memory }) {
  if (memory.type === "video") {
    return (
      <HoverPlayVideo
        src={memory.src}
        className="bw-media absolute inset-0 w-full h-full object-cover object-center"
        playOnHover={true}
      />
    );
  }

  return (
    <img
      src={memory.src}
      alt={`Memory ${memory.id}`}
      className="bw-media absolute inset-0 w-full h-full object-cover object-center"
      loading="lazy"
      draggable={false}
    />
  );
}

function ModalTile({ memory }) {
  if (memory.type === "video") {
    return (
      <>
        {/* Actual preview surface */}
        <HoverPlayVideo
          src={memory.src}
          className="bw-media absolute inset-0 w-full h-full object-cover object-center"
          playOnHover={true}     // hover plays for 3 seconds
          startMuted={true}
        />

        {/* Play badge */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 rounded-full border border-white/15 bg-white/5 backdrop-blur-md flex items-center justify-center text-white/70">
            ▶
          </div>
        </div>

        {/* Soft vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
      </>
    );
  }

  return (
    <img
      src={memory.src}
      alt={`Memory ${memory.id}`}
      className="bw-media absolute inset-0 w-full h-full object-cover object-center"
      loading="lazy"
      draggable={false}
    />
  );
}


function MagneticButton({ children, onClick }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    };

    const reset = () => (el.style.transform = "translate(0px, 0px)");
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <button
      ref={ref}
      onClick={onClick}
      className="
        relative px-8 py-3 rounded-full
        border border-yellow-500/40
        bg-white/5 backdrop-blur-xl
        text-yellow-400
        shadow-[0_25px_60px_-30px_rgba(0,0,0,0.9)]
        transition-colors hover:bg-yellow-500/10
      "
    >
      <span className="inline-flex items-center gap-2">
        {children}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </button>
  );
}

function GalleryModal({ memories, activeIndex, onChangeActive, onClose }) {
  const [lightboxOpen, setLightboxOpen] = useState(activeIndex != null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  useEffect(() => setLightboxOpen(activeIndex != null), [activeIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      }
      if (e.key === "ArrowRight" && lightboxOpen) {
        onChangeActive((i) => Math.min((i ?? 0) + 1, memories.length - 1));
      }
      if (e.key === "ArrowLeft" && lightboxOpen) {
        onChangeActive((i) => Math.max((i ?? 0) - 1, 0));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, memories.length, onClose, onChangeActive]);

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-xl"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div className="mx-auto h-[100dvh] max-w-7xl px-6 py-8 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="serif text-3xl md:text-4xl text-white">All Memories</h3>
            <p className="text-gray-400 text-sm mt-1">Click any tile to open.</p>
          </div>

          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition px-3 py-2 rounded-lg border border-white/10 bg-white/5"
          >
            ✕ Close
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain pr-2">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {memories.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => {
                onChangeActive(idx);
                setLightboxOpen(true);
              }}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 aspect-square hover:scale-[1.02] transition-transform"
            >
              <ModalTile memory={m} />
              <div className="absolute bottom-2 left-2 text-[11px] text-yellow-500 tracking-widest">
                #{String(m.id).padStart(2, "0")}
              </div>
            </button>
            ))}
          </div>
        </div>

        {lightboxOpen && activeIndex != null && (
          <Lightbox
            memory={memories[activeIndex]}
            index={activeIndex}
            total={memories.length}
            onClose={() => setLightboxOpen(false)}
            onPrev={() => onChangeActive((i) => Math.max((i ?? 0) - 1, 0))}
            onNext={() => onChangeActive((i) => Math.min((i ?? 0) + 1, memories.length - 1))}
          />
        )}
      </div>
    </div>,
    document.body
  );
}

function Lightbox({ memory, index, total, onClose, onPrev, onNext }) {
  const label = `#${String(memory.id).padStart(2, "0")} • ${index + 1}/${total}`;

  return (
    <div
      className="fixed inset-0 z-[100000] bg-black/80 backdrop-blur-xl flex items-center justify-center px-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-5xl">
        <div className="flex items-center justify-between mb-4">
          <span className="text-yellow-500/80 text-xs uppercase tracking-[0.3em]">
            {label}
          </span>
          <button onClick={onClose} className="text-white/70 hover:text-white">
            ✕
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
          <div className="h-[70dvh] w-full flex items-center justify-center">
            {memory.type === "video" ? (
              <HoverPlayVideo
                src={memory.src}
                className="w-full h-full object-contain"
                playOnHover={true} // play 3 seconds on hover
              />
            ) : (
              <img
                src={memory.src}
                alt={`Memory ${memory.id}`}
                className="w-full h-full object-contain"
                draggable={false}
              />
            )}
          </div>
        </div>

        <div className="mt-4 flex justify-between">
          <button
            onClick={onPrev}
            className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/80 hover:text-white transition"
          >
            ← Prev
          </button>
          <button
            onClick={onNext}
            className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/80 hover:text-white transition"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Hover-play video (kept here for future use).
 * If your project is now all JPG, it won't run.
 */
function HoverPlayVideo({ src, className = "", playOnHover = true }) {
  const ref = useRef(null);
  const timerRef = useRef(null);

  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
  };

  const playFor3s = async () => {
    const v = ref.current;
    if (!v) return;

    try {
      v.controls = false;
      await v.play();

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(stop, 3000);
    } catch {}
  };

  return (
    <video
      ref={ref}
      src={src}
      className={className}
      muted
      playsInline
      preload="metadata"
      controls={false}
      loop={false}
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback noremoteplayback"
      x-webkit-airplay="deny"
      onMouseEnter={playOnHover ? playFor3s : undefined}
      onMouseLeave={playOnHover ? stop : undefined}
      onTouchStart={playOnHover ? playFor3s : undefined}
    />
  );
}
