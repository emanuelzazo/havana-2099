import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      className="glass-strong fixed top-[92px] right-4 z-[110] flex items-center gap-0.5 rounded-full p-1"
      role="group"
      aria-label="Language selector"
    >
      {(["es", "en"] as const).map((lang) => {
        const isActive = language === lang;
        return (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            aria-label={lang === "es" ? "Cambiar a español" : "Switch to English"}
            className={`hud-label relative rounded-full px-3 py-1.5 text-[11px] transition-colors duration-300 ${
              isActive ? "text-black" : "text-[color:var(--color-muted)] hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="language-toggle-pill"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
                className="absolute inset-0 rounded-full bg-[color:var(--color-cyan)] shadow-[0_0_18px_rgba(0,229,255,0.55)]"
              />
            )}
            <span className="relative z-10">{lang.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
