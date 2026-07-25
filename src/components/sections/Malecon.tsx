import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

export function Malecon() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.28]);
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.4, 0.75, 1], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.15, 0.4], [40, 0]);

  return (
    <section ref={ref} className="relative h-[220vh] w-full bg-black">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <motion.img
          src="/assets/images/03-malecon.webp"
          alt={t.malecon.imageAlt}
          style={{ scale: imgScale }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/65" />
        <div className="pointer-events-none absolute inset-0 bg-radial-fade" />

        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
        >
          <HudLabel index={t.malecon.index} label={t.malecon.label} className="justify-center" indexClassName="text-[color:var(--color-cyan)]" />
          <h2 className="text-balance mt-8 max-w-3xl text-[10vw] font-semibold leading-tight tracking-tight text-white md:text-[4.4vw]">
            {t.malecon.title}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
