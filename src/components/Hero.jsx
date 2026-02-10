export default function Hero() {
  return (
    <section id="section-0" className="h-screen flex items-center justify-center relative">
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-50" />

      <div className="relative z-10 text-center px-6">
        <p className="text-yellow-500 tracking-[0.3em] text-sm uppercase mb-6">
          A Celebration of
        </p>

        <h1 className="serif text-7xl md:text-9xl lg:text-[12rem] font-light bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-200 bg-clip-text text-transparent leading-none mb-8">
          <span className="goodness-shimmer">GOODNESS</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
          Some people illuminate the world just by being in it.  
          This space is dedicated to the light you bring.
        </p>

        <div className="mt-16">
          <div className="w-6 h-10 border-2 border-yellow-500/50 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-yellow-500 rounded-full mt-2 animate-bounce" />
          </div>
          <p className="text-xs text-yellow-500/70 mt-4 tracking-widest uppercase">
            Scroll to explore
          </p>
        </div>
      </div>
    </section>
  );
}
