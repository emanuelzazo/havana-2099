import { Reveal } from "../Reveal";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const GALLERY_META = [
  { key: "15-gallery-01", src: "/assets/images/15-gallery-01.webp" },
  { key: "16-gallery-02", src: "/assets/images/16-gallery-02.webp" },
  { key: "17-gallery-03", src: "/assets/images/17-gallery-03.webp" },
  { key: "18-gallery-04", src: "/assets/images/18-gallery-04.webp" },
] as const;

export function Gallery() {
  const { t } = useLanguage();
  const GALLERY = GALLERY_META.map((meta) => ({
    ...meta,
    caption: t.gallery.captions[meta.key],
  }));

  return (
    <section className="relative w-full bg-black px-6 py-28 md:px-16 md:py-36">
      <Reveal>
        <HudLabel index={t.gallery.index} label={t.gallery.label} indexClassName="text-[color:var(--color-cyan)]" />
      </Reveal>
      <Reveal delay={0.1} className="mt-6 max-w-xl">
        <h2 className="text-[8vw] font-semibold leading-[1.05] tracking-tight text-white md:text-[3vw]">
          {t.gallery.title}
        </h2>
      </Reveal>

      <div className="mt-16 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {GALLERY.map((item, i) => (
          <Reveal
            key={item.src}
            delay={i * 0.08}
            className="group relative mb-5 break-inside-avoid overflow-hidden rounded-2xl"
          >
            <img
              src={item.src}
              alt={item.caption}
              className="w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="hud-label absolute bottom-4 left-4 text-[10px] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {item.caption}
            </span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
