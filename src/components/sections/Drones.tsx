import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const DRONES_META = [
  { name: "Scout-1", range: "1.2 km" },
  { name: "Sentinel", range: "600 m" },
  { name: "Ráfaga", range: "900 m" },
] as const;

export function Drones() {
  const { t } = useLanguage();
  const DRONES = DRONES_META.map((meta) => ({
    ...meta,
    role: t.drones.items[meta.name].role,
  }));

  return (
    <section className="relative w-full bg-[color:var(--color-bg-elevated)] px-6 py-28 md:px-16 md:py-36">
      <Reveal>
        <HudLabel index={t.drones.index} label={t.drones.label} indexClassName="text-[color:var(--color-cyan)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-xl">
        <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
          {t.drones.title}
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-3">
        {DRONES.map((drone, i) => (
          <Reveal key={drone.name} delay={i * 0.1} className="group relative bg-[color:var(--color-bg)] p-10">
            <div className="relative mx-auto aspect-square w-2/3 max-w-[220px]">
              <img
                src="/assets/images/12-drone.webp"
                alt={drone.name}
                className="h-full w-full object-contain opacity-90 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2"
              />
            </div>
            <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-5">
              <div>
                <h3 className="text-lg font-medium text-white">{drone.name}</h3>
                <p className="hud-label mt-1 text-[10px] text-[color:var(--color-muted)]">{drone.role}</p>
              </div>
              <span className="hud-label text-[10px] text-[color:var(--color-cyan)]">{drone.range}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
