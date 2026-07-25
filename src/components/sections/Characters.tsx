import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Reveal } from "../Reveal";
import { RevealWords } from "../RevealWords";
import { HudLabel } from "../HudLabel";
import { useLanguage } from "../../context/LanguageContext";

const CHARACTERS_META = [
  { key: "main", image: "/assets/images/08-character-rebel.webp", accent: "var(--color-cyan)" },
  { key: "rebel", image: "/assets/images/07-character-main.webp", accent: "var(--color-magenta)" },
  { key: "corporation", image: "/assets/images/09-character-corporation.webp", accent: "var(--color-purple)" },
] as const;

type CharacterData = {
  key: (typeof CHARACTERS_META)[number]["key"];
  image: string;
  accent: string;
  name: string;
  role: string;
  desc: string;
};

export function Characters() {
  const { t } = useLanguage();
  const CHARACTERS = CHARACTERS_META.map((meta) => ({
    ...meta,
    name: t.characters.items[meta.key].name,
    role: t.characters.items[meta.key].role,
    desc: t.characters.items[meta.key].desc,
  }));

  return (
    <section id="characters" className="relative w-full bg-black">
      <div className="px-6 pt-28 md:px-16">
        <Reveal>
          <HudLabel index={t.characters.index} label={t.characters.label} indexClassName="text-[color:var(--color-cyan)]" />
        </Reveal>
      </div>
      {CHARACTERS.map((character, i) => (
        <CharacterPanel key={character.key} character={character} index={i} />
      ))}
    </section>
  );
}

function CharacterPanel({ character, index }: { character: CharacterData; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const isFlipped = index % 2 === 1;

  return (
    <div ref={ref} className="relative mt-10 h-[100svh] w-full overflow-hidden md:mt-0">
      <motion.img
        src={character.image}
        alt={character.name}
        style={{ y }}
        className="absolute inset-0 h-[118%] w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/55" />
      <div
        className={`absolute inset-0 bg-gradient-to-r ${
          isFlipped ? "from-transparent to-black/75" : "from-black/75 to-transparent"
        }`}
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-end px-6 pb-20 md:px-16 md:pb-28 ${
          isFlipped ? "items-start md:items-end md:text-right" : "items-start"
        }`}
      >
        <Reveal>
          <span className="hud-label" style={{ color: character.accent }}>
            {character.role}
          </span>
        </Reveal>

        <h3 className="mt-4 text-[13vw] font-extrabold leading-[0.9] tracking-tight text-white md:text-[5.5vw]">
          <RevealWords text={character.name} />
        </h3>

        <Reveal
          delay={0.25}
          className={`mt-5 max-w-md text-base font-light leading-relaxed text-[color:var(--color-muted)] ${
            isFlipped ? "md:ml-auto" : ""
          }`}
        >
          <p>{character.desc}</p>
        </Reveal>
      </div>
    </div>
  );
}
