import { Sparkles } from "lucide-react";

export default function Essence({ featuredSrc }) {
  return (
    <section id="section-1" className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* TEXT CARD — shaped/styled like original */}
          <div className="order-2 md:order-1">
            <div className="glass-card glass glass-glow rounded-2xl p-8 md:p-12 relative overflow-hidden">
              {/* shimmer overlay (same as original) */}
              <div className="absolute inset-0 shimmer opacity-20 pointer-events-none" />

              <div className="relative z-10">
                <Sparkles className="w-8 h-8 text-yellow-500 mb-6" />

                <h2 className="serif text-4xl md:text-5xl mb-6 text-white">
                  The Quality of Your Presence
                </h2>

                <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                  In a world that often rushes past the beautiful details, you pause. You notice.
                  You care with an intensity that makes everyone around you feel seen, valued, and understood.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  This isn't about romance—it's about recognizing rare souls. The kind of person who makes ordinary moments
                  feel like memories worth keeping.
                </p>
              </div>
            </div>
          </div>

          {/* CIRCULAR IMAGE FRAME — replaces 20 memories circle */}
          <div className="order-1 md:order-2 relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* same glow behind circle as original */}
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/20 to-transparent rounded-full blur-2xl transform rotate-12" />

              {/* circle frame */}
              <div
                className="glass-card glass glass-glow rounded-full aspect-square flex items-center justify-center relative overflow-hidden group"
                id="essence-circle"
              >
                {/* subtle shimmer / glare on the circle */}
                <div className="absolute inset-0 shimmer opacity-15 pointer-events-none" />

                {/* image */}
                <img
                  src={
                    featuredSrc ||
                    "https://images.unsplash.com/photo-1520975958225-4f31a17c6d38?auto=format&fit=crop&w=800&q=60"
                  }
                  alt="Featured memory"
                  className="w-full h-full object-cover bw-to-color"
                  draggable={false}
                />

                {/* gradient vignette like original */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

                {/* label */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center pointer-events-none">
                  <span className="text-[11px] text-yellow-500 uppercase tracking-[0.25em]">
                    Featured Moment
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
