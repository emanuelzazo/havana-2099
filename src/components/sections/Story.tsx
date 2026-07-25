import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "../Reveal";
import { RevealWords } from "../RevealWords";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

export function Story() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 0.55, 0.85]);

  return (
    <section id="story" ref={ref} className="relative min-h-[130vh] w-full overflow-hidden bg-black">
      <motion.img
        src="/assets/images/02-city.webp"
        alt={t.story.imageAlt}
        style={{ scale: imgScale }}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative z-10 mx-auto flex min-h-[130vh] max-w-6xl flex-col items-start justify-center px-6 md:px-16">
        <Reveal>
          <HudLabel index={t.story.index} label={t.story.label} indexClassName="text-[color:var(--color-cyan)]" />
        </Reveal>

        <h2 className="mt-8 max-w-4xl text-[9.5vw] font-semibold leading-[1.02] tracking-tight text-white md:text-[4.6vw]">
          <RevealWords text={t.story.title} />
        </h2>

        <Reveal
          delay={0.25}
          className="mt-10 max-w-xl text-base font-light leading-relaxed text-[color:var(--color-muted)] md:text-lg"
        >
          <p>{t.story.body}</p>
        </Reveal>
      </div>
    </section>
  );
}
