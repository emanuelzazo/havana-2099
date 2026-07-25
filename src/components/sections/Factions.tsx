import { Bot, Building2, CircleDollarSign, Flame } from "lucide-react";
import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const FACTIONS_META = [
  { key: "corporation", icon: Building2, accent: "var(--color-purple)" },
  { key: "resistance", icon: Flame, accent: "var(--color-magenta)" },
  { key: "black-market", icon: CircleDollarSign, accent: "var(--color-orange)" },
  { key: "security", icon: Bot, accent: "var(--color-cyan)" },
] as const;

export function Factions() {
  const { t } = useLanguage();
  const FACTIONS = FACTIONS_META.map((meta) => ({
    ...meta,
    name: t.factions.items[meta.key].name,
    desc: t.factions.items[meta.key].desc,
  }));

  return (
    <section id="factions" className="relative w-full bg-[color:var(--color-bg-elevated)] px-6 py-28 md:px-16 md:py-36">
      <Reveal>
        <HudLabel index={t.factions.index} label={t.factions.label} indexClassName="text-[color:var(--color-magenta)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-xl">
        <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
          {t.factions.title}
        </h2>
      </Reveal>

      <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {FACTIONS.map((faction, i) => {
          const Icon = faction.icon;
          return (
            <Reveal
              key={faction.key}
              delay={i * 0.08}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl"
            >
              <img
                src="/assets/images/14-faction.webp"
                alt={faction.name}
                className="h-full w-full object-cover opacity-70 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
              <div
                className="absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: faction.accent }}
              />

              <div className="absolute inset-0 flex flex-col justify-between p-7">
                <Icon size={26} style={{ color: faction.accent }} />
                <div>
                  <h3 className="text-2xl font-semibold text-white">{faction.name}</h3>
                  <p className="mt-2 max-w-sm text-sm font-light leading-relaxed text-[color:var(--color-muted)]">
                    {faction.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
