import { featured } from "./lib/memories";
import ExperienceChrome from "./components/ExperienceChrome";
import Hero from "./components/Hero";
import Essence from "./components/Essence";
import Gallery from "./components/Gallery";
import Words from "./components/Words";
import Finale from "./components/Finale";

export default function App() {
  return (
    <ExperienceChrome>
      <main className="overflow-x-hidden">
        <Hero />
        <Essence featuredSrc={featured?.src} />
        <Gallery />
        <Words />
        <Finale />
      </main>
    </ExperienceChrome>
  );
}
