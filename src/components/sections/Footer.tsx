import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../Reveal";
import { useLanguage } from "../../context/LanguageContext";

const PLATFORMS = ["Steam", "Epic Games", "Xbox", "PlayStation"] as const;
const SOCIAL = ["Discord", "Twitter"] as const;

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative w-full overflow-hidden bg-black">
      <div className="relative px-6 pt-28 md:px-16 md:pt-36">
        <img
          src="/assets/images/19-footer-bg.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />

        <div className="relative z-10">
          <Reveal>
            <h2 className="max-w-3xl text-[10vw] font-extrabold leading-[0.92] tracking-tight text-white md:text-[5vw]">
              {t.footer.title}
            </h2>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-white/10 pb-16 pt-12 md:grid-cols-3">
            <Reveal>
              <img src="/assets/images/20-logo.webp" alt={t.footer.logoAlt} className="h-10 w-auto" />
              <p className="mt-5 max-w-xs text-sm font-light leading-relaxed text-[color:var(--color-muted)]">
                {t.footer.desc}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="hud-label text-[color:var(--color-muted)]">{t.footer.platformsLabel}</p>
              <ul className="mt-5 space-y-3">
                {PLATFORMS.map((platform) => (
                  <li key={platform}>
                    <a
                      href="#"
                      className="group inline-flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white"
                    >
                      {t.footer.platforms[platform]}
                      <ArrowUpRight
                        size={14}
                        className="text-[color:var(--color-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--color-cyan)]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="hud-label text-[color:var(--color-muted)]">{t.footer.communityLabel}</p>
              <ul className="mt-5 space-y-3">
                {SOCIAL.map((social) => (
                  <li key={social}>
                    <a
                      href="#"
                      className="group inline-flex items-center gap-2 text-white/80 transition-colors duration-300 hover:text-white"
                    >
                      {t.footer.social[social]}
                      <ArrowUpRight
                        size={14}
                        className="text-[color:var(--color-muted)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--color-cyan)]"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 py-8 hud-label text-[10px] text-[color:var(--color-faint)] md:flex-row md:items-center md:justify-between">
            <span>{t.footer.copyright}</span>
            <span>{t.footer.fiction}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
