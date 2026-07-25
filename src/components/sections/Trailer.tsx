import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Play, X } from "lucide-react";
import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

export function Trailer() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="relative w-full bg-[color:var(--color-bg-elevated)] px-6 py-28 md:px-16 md:py-36">
      <Reveal>
        <HudLabel index={t.trailer.index} label={t.trailer.label} indexClassName="text-[color:var(--color-cyan)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-xl">
        <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
          {t.trailer.title}
        </h2>
      </Reveal>

      <Reveal delay={0.2} className="group relative mt-14 aspect-video w-full overflow-hidden rounded-2xl">
        <img
          src="/assets/images/01-hero.webp"
          alt={t.trailer.imageAlt}
          className="h-full w-full object-cover opacity-70 transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute left-6 top-6 hud-label text-white/70 md:left-8 md:top-8">{t.trailer.officialTrailer}</div>
        <div className="absolute bottom-6 right-6 hud-label text-white/70 md:bottom-8 md:right-8">{t.trailer.duration}</div>

        <button
          onClick={() => setIsOpen(true)}
          aria-label={t.trailer.playAria}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full md:h-28 md:w-28">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/10" />
            <span className="glass-strong absolute inset-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" />
            <Play size={26} className="relative z-10 translate-x-0.5 fill-white text-white md:h-8 md:w-8" />
          </span>
        </button>
      </Reveal>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-6"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative w-full max-w-3xl rounded-2xl p-10 text-center"
            >
              <button
                onClick={() => setIsOpen(false)}
                aria-label={t.trailer.closeAria}
                className="absolute right-5 top-5 text-white/60 transition-colors hover:text-white"
              >
                <X size={20} />
              </button>
              <p className="hud-label text-[color:var(--color-cyan)]">{t.trailer.modalTitle}</p>
              <p className="mt-4 text-2xl font-light text-white">{t.trailer.comingSoon}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
