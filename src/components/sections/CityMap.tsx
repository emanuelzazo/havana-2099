import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const HOTSPOTS_META = [
  { id: "spire", x: 62, y: 30, image: "/assets/images/13-map-spire.webp" },
  { id: "malecon", x: 24, y: 62, image: "/assets/images/13-map-malecon.webp" },
  { id: "vedado", x: 44, y: 46, image: "/assets/images/13-map-vedado.webp" },
  { id: "port", x: 78, y: 68, image: "/assets/images/13-map-port.webp" },
] as const;

export function CityMap() {
  const { t } = useLanguage();
  const [active, setActive] = useState<string | null>(null);

  const HOTSPOTS = HOTSPOTS_META.map((meta) => ({
    ...meta,
    name: t.cityMap.hotspots[meta.id].name,
    desc: t.cityMap.hotspots[meta.id].desc,
  }));

  const CONNECTIONS: [(typeof HOTSPOTS)[number], (typeof HOTSPOTS)[number]][] = [];
  for (let i = 0; i < HOTSPOTS.length; i++) {
    for (let j = i + 1; j < HOTSPOTS.length; j++) {
      CONNECTIONS.push([HOTSPOTS[i], HOTSPOTS[j]]);
    }
  }

  const activeHotspot = HOTSPOTS.find((h) => h.id === active);

  return (
    <section id="map" className="relative w-full bg-black px-6 py-28 md:px-16 md:py-36">
      <Reveal>
        <HudLabel index={t.cityMap.index} label={t.cityMap.label} indexClassName="text-[color:var(--color-purple)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-xl">
        <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
          {t.cityMap.title}
        </h2>
      </Reveal>

      <Reveal delay={0.2} className="relative mt-14 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
        <img
          src="/assets/images/13-map.webp"
          alt={t.cityMap.imageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-[color:var(--color-bg)]/70" />
        <div className="absolute inset-0 bg-radial-fade" />

        <motion.div
          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[color:var(--color-purple)]/15 to-transparent"
          animate={{ top: ["-10%", "110%"] }}
          transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        />

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {CONNECTIONS.map(([a, b], i) => (
            <g key={`${a.id}-${b.id}`}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="var(--color-purple)"
                strokeOpacity={0.28}
                strokeWidth={1}
                vectorEffect="non-scaling-stroke"
              />
              <motion.circle
                r={1.6}
                fill="var(--color-blue)"
                style={{ filter: "drop-shadow(0 0 8px var(--color-blue))" }}
                animate={{ cx: [a.x, b.x, a.x], cy: [a.y, b.y, a.y] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              />
            </g>
          ))}
        </svg>

        {HOTSPOTS.map((spot) => (
          <button
            key={spot.id}
            onMouseEnter={() => setActive(spot.id)}
            onMouseLeave={() => setActive((cur) => (cur === spot.id ? null : cur))}
            onClick={() => setActive((cur) => (cur === spot.id ? null : spot.id))}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            aria-label={spot.name}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--color-blue)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--color-blue)] shadow-[0_0_20px_var(--color-blue)]" />
            </span>
            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap hud-label text-[9px] text-white/75">
              {spot.name}
            </span>
          </button>
        ))}

        {activeHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              left: `${Math.min(activeHotspot.x + 4, 68)}%`,
              top: `${Math.min(activeHotspot.y, 68)}%`,
            }}
            className="glass-strong absolute w-56 overflow-hidden rounded-xl"
          >
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={activeHotspot.image}
                alt={activeHotspot.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <p className="hud-label text-[10px] text-[color:var(--color-purple)]">{activeHotspot.name}</p>
              <p className="mt-1.5 text-sm font-light leading-relaxed text-[color:var(--color-muted)]">
                {activeHotspot.desc}
              </p>
            </div>
          </motion.div>
        )}
      </Reveal>
    </section>
  );
}
