import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const VEHICLES_META = [
  { name: "Interceptor V12", top: "412 km/h", power: "1,180 hp", image: "/assets/images/11-car-01.webp" },
  { name: "Nómada ATV", top: "260 km/h", power: "640 hp", image: "/assets/images/11-car-02.webp" },
  { name: "Fantasma GT", top: "380 km/h", power: "920 hp", image: "/assets/images/11-car-03.webp" },
  { name: "Halcón X", top: "340 km/h", power: "310 hp", image: "/assets/images/11-car-04.webp" },
] as const;

export function Vehicles() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  const VEHICLES = VEHICLES_META.map((meta) => ({
    ...meta,
    type: t.vehicles.items[meta.name].type,
    grip: t.vehicles.items[meta.name].grip,
  }));

  const go = (dir: 1 | -1) => setActive((prev) => (prev + dir + VEHICLES.length) % VEHICLES.length);
  const vehicle = VEHICLES[active];

  return (
    <section className="relative w-full overflow-hidden bg-black py-28 md:py-36">
      <div className="px-6 md:px-16">
        <Reveal>
          <HudLabel index={t.vehicles.index} label={t.vehicles.label} indexClassName="text-[color:var(--color-blue)]" />
        </Reveal>
        <Reveal delay={0.1} className="mt-6 max-w-xl">
          <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
            {t.vehicles.title}
          </h2>
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 items-center gap-10 px-6 md:grid-cols-2 md:px-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[color:var(--color-bg-panel)]">
          <AnimatePresence mode="wait">
            <motion.img
              key={vehicle.name}
              src={vehicle.image}
              alt={vehicle.name}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={vehicle.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="hud-label text-[color:var(--color-blue)]">{vehicle.type}</span>
              <h3 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-5xl">{vehicle.name}</h3>

              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                <div>
                  <p className="hud-label text-[10px] text-[color:var(--color-muted)]">{t.vehicles.topSpeed}</p>
                  <p className="mt-1.5 text-lg font-medium text-white">{vehicle.top}</p>
                </div>
                <div>
                  <p className="hud-label text-[10px] text-[color:var(--color-muted)]">{t.vehicles.power}</p>
                  <p className="mt-1.5 text-lg font-medium text-white">{vehicle.power}</p>
                </div>
                <div>
                  <p className="hud-label text-[10px] text-[color:var(--color-muted)]">{t.vehicles.drivetrain}</p>
                  <p className="mt-1.5 text-lg font-medium text-white">{vehicle.grip}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-5">
            <button
              onClick={() => go(-1)}
              aria-label={t.vehicles.prevAria}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={t.vehicles.nextAria}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10"
            >
              <ArrowRight size={16} />
            </button>
            <span className="hud-label text-[color:var(--color-muted)]">
              0{active + 1} / 0{VEHICLES.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
