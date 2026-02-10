export default function SpotifyPlaylist() {
  const src =
    "https://open.spotify.com/embed/playlist/4nSRiYj9xtdXAIR2T6gE3d?utm_source=generator";

  return (
    <section id="section-5" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-60" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="serif text-4xl md:text-6xl goodness-shimmer">
            A Little Soundtrack
          </h2>
          <p className="text-gray-400 mt-3">
            I made this for you; press play whenever you miss me.
          </p>
        </div>

        <div className="glass glass-shimmer glass-glow rounded-2xl border border-white/10 overflow-hidden">
          <div className="aspect-[16/9] md:aspect-[21/9]">
            <iframe
              title="Spotify Playlist"
              src={src}
              width="100%"
              height="100%"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full h-full"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
