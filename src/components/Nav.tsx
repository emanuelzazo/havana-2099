import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { GameButton } from "./GameButton";
import { useLanguage } from "../context/LanguageContext";

export function Nav() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  const NAV_LINKS = [
    { label: t.nav.links.story, href: "#story" },
    { label: t.nav.links.gameplay, href: "#gameplay" },
    { label: t.nav.links.characters, href: "#characters" },
    { label: t.nav.links.arsenal, href: "#weapons" },
    { label: t.nav.links.map, href: "#map" },
    { label: t.nav.links.factions, href: "#factions" },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 40);
  });

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          isScrolled ? "glass-strong py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-12">
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/assets/images/20-logo.webp" alt={t.nav.logoAlt} className="h-8 w-auto md:h-9" />
          </a>

          <nav className="hidden lg:flex items-center gap-9 hud-label text-[color:var(--color-muted)]">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="relative transition-colors duration-300 hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <GameButton variant="secondary" className="!px-6 !py-2.5 text-xs">
              {t.nav.preorder}
            </GameButton>
          </div>

          <button
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={t.nav.toggleMenu}
            className="group relative z-[60] flex flex-col items-end gap-[6px] lg:hidden"
          >
            <span
              className={`h-[1.5px] bg-white transition-all duration-300 ${
                isMenuOpen ? "w-7 rotate-45 translate-y-[3.75px]" : "w-7 group-hover:w-5"
              }`}
            />
            <span
              className={`h-[1.5px] bg-white transition-all duration-300 ${
                isMenuOpen ? "w-7 -rotate-45 -translate-y-[3.75px]" : "w-7 group-hover:w-7"
              }`}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 glass-strong lg:hidden"
          >
            <motion.nav
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
              className="flex h-full flex-col items-center justify-center gap-8"
            >
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.label}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-3xl font-light tracking-tight text-white"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}>
                <GameButton variant="primary" onClick={() => setIsMenuOpen(false)} className="mt-4">
                  {t.nav.preorder}
                </GameButton>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
