import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { GlowField } from "../GlowField";
import { useLanguage } from "../../context/LanguageContext";

const GAMEPLAY_META = [
  { key: "combat", image: "/assets/images/04-gameplay-combat.webp", accent: "var(--color-orange)" },
  { key: "hacking", image: "/assets/images/05-gameplay-hacking.webp", accent: "var(--color-magenta)" },
  { key: "exploration", image: "/assets/images/06-gameplay-exploration.webp", accent: "var(--color-cyan)" },
] as const;

export function Gameplay() {
  const { t } = useLanguage();
  const GAMEPLAY_ITEMS = GAMEPLAY_META.map((meta) => ({
    ...meta,
    title: t.gameplay.items[meta.key].title,
    desc: t.gameplay.items[meta.key].desc,
  }));

  return (
    <section id="gameplay" className="relative w-full overflow-hidden bg-black px-6 py-28 md:px-16 md:py-36">
      <GlowField className="-z-10 opacity-60" colors={["var(--color-orange)", "var(--color-magenta)"]} />
      <Reveal>
        <HudLabel index={t.gameplay.index} label={t.gameplay.label} indexClassName="text-[color:var(--color-cyan)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-2xl">
        <h2 className="text-[8.5vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3.2vw]">
          {t.gameplay.title}
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-3">
        {GAMEPLAY_ITEMS.map((item, i) => (
          <Reveal
            key={item.key}
            delay={i * 0.12}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10 transition-colors duration-500 group-hover:from-black/95" />
            <div
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ boxShadow: `inset 0 0 120px ${item.accent}` }}
            />

            <div className="absolute inset-0 flex flex-col justify-end p-7">
              <span className="hud-label mb-2" style={{ color: item.accent }}>
                0{i + 1}
              </span>
              <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-0 max-h-0 overflow-hidden text-sm font-light leading-relaxed text-[color:var(--color-muted)] opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:mt-3 group-hover:max-h-24 group-hover:opacity-100">
                {item.desc}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
