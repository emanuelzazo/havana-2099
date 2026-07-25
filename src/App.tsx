import { motion, useScroll } from "motion/react";
import { LanguageToggle } from "./components/LanguageToggle";
import { Nav } from "./components/Nav";
import { Hero } from "./components/sections/Hero";
import { Story } from "./components/sections/Story";
import { Malecon } from "./components/sections/Malecon";
import { Gameplay } from "./components/sections/Gameplay";
import { Characters } from "./components/sections/Characters";
import { Weapons } from "./components/sections/Weapons";
import { Vehicles } from "./components/sections/Vehicles";
import { Drones } from "./components/sections/Drones";
import { CityMap } from "./components/sections/CityMap";
import { Factions } from "./components/sections/Factions";
import { Gallery } from "./components/sections/Gallery";
import { Trailer } from "./components/sections/Trailer";
import { Footer } from "./components/sections/Footer";

export default function App() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="relative w-full bg-[color:var(--color-bg)]">
      <div className="noise-fixed" />

      {/* z-[110] in LanguageToggle keeps it above .noise-fixed (z-100) and the
          scroll progress bar (z-[70]) so it's never visually clipped/hidden. */}
      <LanguageToggle />

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-[color:var(--color-cyan)] via-[color:var(--color-purple)] to-[color:var(--color-magenta)]"
      />

      <Nav />

      <main>
        <Hero />
        <Story />
        <Malecon />
        <Gameplay />
        <Characters />
        <Weapons />
        <Vehicles />
        <Drones />
        <CityMap />
        <Factions />
        <Gallery />
        <Trailer />
      </main>

      <Footer />
    </div>
  );
}
