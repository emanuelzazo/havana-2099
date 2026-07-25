import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { GlowField } from "../GlowField";
import { useLanguage } from "../../context/LanguageContext";

const WEAPONS_META = [
  { name: "Cazador MK-IV", image: "/assets/images/10-weapon-01.webp", stats: { power: 78, range: 65, control: 60 } },
  { name: "Pulso Ion", image: "/assets/images/10-weapon-02.webp", stats: { power: 55, range: 40, control: 88 } },
  { name: "Segador Silencioso", image: "/assets/images/10-weapon-03.webp", stats: { power: 70, range: 15, control: 92 } },
  { name: "Tormenta EMP", image: "/assets/images/10-weapon-04.webp", stats: { power: 90, range: 55, control: 45 } },
  { name: "Vigía .50", image: "/assets/images/10-weapon-05.webp", stats: { power: 95, range: 98, control: 30 } },
  { name: "Enjambre", image: "/assets/images/10-weapon-06.webp", stats: { power: 62, range: 48, control: 74 } },
] as const;

export function Weapons() {
  const { t } = useLanguage();

  const WEAPONS = WEAPONS_META.map((meta) => ({
    ...meta,
    type: t.weapons.items[meta.name].type,
  }));

  const STAT_LABELS: { key: keyof (typeof WEAPONS)[number]["stats"]; label: string }[] = [
    { key: "power", label: t.weapons.stats.power },
    { key: "range", label: t.weapons.stats.range },
    { key: "control", label: t.weapons.stats.control },
  ];

  // Rendered 3x so the strip can loop seamlessly in both directions.
  const LOOPED_WEAPONS = [...WEAPONS, ...WEAPONS, ...WEAPONS];

  const scrollerRef = useRef<HTMLDivElement>(null);
  const setWidthRef = useRef(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    setWidthRef.current = el.scrollWidth / 3;
    el.scrollLeft = setWidthRef.current;

    function handleScroll() {
      if (!el) return;
      const setWidth = setWidthRef.current;
      if (!setWidth) return;

      if (el.scrollLeft < setWidth * 0.5 || el.scrollLeft > setWidth * 1.5) {
        const prevBehavior = el.style.scrollBehavior;
        el.style.scrollBehavior = "auto";
        el.scrollLeft = el.scrollLeft < setWidth * 0.5 ? el.scrollLeft + setWidth : el.scrollLeft - setWidth;
        el.style.scrollBehavior = prevBehavior;
      }
    }

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 320) + 20;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section id="weapons" className="relative w-full overflow-hidden bg-[color:var(--color-bg-elevated)] py-28 md:py-36">
      <GlowField className="-z-10 opacity-50" colors={["var(--color-orange)", "var(--color-blue)"]} />
      <div className="flex flex-wrap items-end justify-between gap-8 px-6 md:px-16">
        <div>
          <Reveal>
            <HudLabel index={t.weapons.index} label={t.weapons.label} indexClassName="text-[color:var(--color-orange)]" />
          </Reveal>
          <Reveal delay={0.1} className="mt-6 max-w-xl">
            <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
              {t.weapons.title}
            </h2>
          </Reveal>
        </div>

        <div className="hidden gap-3 md:flex">
          <button
            onClick={() => scrollByCards(-1)}
            aria-label={t.weapons.prevAria}
            className="glass flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() => scrollByCards(1)}
            aria-label={t.weapons.nextAria}
            className="glass flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:px-16 [&::-webkit-scrollbar]:hidden"
      >
        {LOOPED_WEAPONS.map((weapon, i) => (
          <div
            key={`${weapon.name}-${i}`}
            data-card
            className="group relative w-[78vw] flex-shrink-0 snap-start overflow-hidden rounded-2xl bg-[color:var(--color-bg-panel)] sm:w-[46vw] md:w-[320px]"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={weapon.image}
                alt={weapon.name}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-bg-panel)] to-transparent" />
            </div>

            <div className="p-6">
              <span className="hud-label text-[color:var(--color-orange)]">{weapon.type}</span>
              <h3 className="mt-2 text-xl font-semibold text-white">{weapon.name}</h3>

              <div className="mt-5 space-y-3">
                {STAT_LABELS.map(({ key, label }) => (
                  <div key={key}>
                    <div className="mb-1.5 flex justify-between hud-label text-[10px] text-[color:var(--color-muted)]">
                      <span>{label}</span>
                      <span>{weapon.stats[key]}</span>
                    </div>
                    <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-[color:var(--color-orange)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{ width: `${weapon.stats[key]}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
