import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ChevronDown, Play } from "lucide-react";
import { Particles } from "../Particles";
import { GameButton } from "../GameButton";
import { RevealWords } from "../RevealWords";
import { useMouseParallax } from "../../hooks/useMouseParallax";
import { useLanguage } from "../../context/LanguageContext";

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.24]);
  const imgOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, 90]);

  const parallax = useMouseParallax(10);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-[color:var(--color-bg)]">
      <motion.div style={{ y: imgY, scale: imgScale, opacity: imgOpacity }} className="absolute inset-0 will-change-transform">
        <motion.img
          src="/assets/images/01-hero.webp"
          alt={t.hero.imageAlt}
          style={{ x: parallax.x, y: parallax.y }}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-bg)] via-black/25 to-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/45" />
      </motion.div>

      <Particles count={42} />
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-16 md:pb-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6 flex items-center gap-3 hud-label text-[color:var(--color-cyan)]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span>{t.hero.badge}</span>
        </motion.div>

        <h1 className="text-[16vw] md:text-[9vw] font-extrabold leading-[0.84] tracking-[-0.04em] text-white">
          <RevealWords text={t.hero.title} delay={0.35} />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-lg text-lg font-light leading-relaxed text-[color:var(--color-muted)] md:text-xl"
        >
          {t.hero.taglineLine1}
          <br />
          {t.hero.taglineLine2}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <GameButton variant="primary">{t.hero.preorder}</GameButton>
          <GameButton variant="secondary" icon={<Play size={13} className="fill-current" />}>
            {t.hero.watchTrailer}
          </GameButton>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 1 }}
        className="absolute bottom-9 right-6 z-10 hidden flex-col items-center gap-3 md:right-16 lg:flex"
      >
        <span className="hud-label text-[color:var(--color-muted)] [writing-mode:vertical-rl]">{t.hero.scroll}</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown size={16} className="text-[color:var(--color-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
