import { featured } from "./lib/memories";
import ExperienceChrome from "./components/ExperienceChrome";
import Hero from "./components/Hero";
import Essence from "./components/Essence";
import Gallery from "./components/Gallery";
import Words from "./components/Words";
import Finale from "./components/Finale";
import SpotifyPlaylist from "./components/SpotifyPlaylist";
import CustomCursor from "./chrome/CustomCursor";

export default function App() {
  return (
    <ExperienceChrome>
      <CustomCursor enabled />
      <main className="overflow-x-hidden">
        <Hero />
        <Essence featuredSrc={featured?.src} />
        <Gallery />
        <Words />
        <SpotifyPlaylist />
        <Finale />
      </main>
    </ExperienceChrome>
  );
}
