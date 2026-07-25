import { motion } from "motion/react";
import { blurReveal, staggerContainer, viewportOnce } from "../lib/variants";

export function RevealWords({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={staggerContainer(stagger, delay)}
      className={className}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top pb-[0.15em] mr-[0.28em]">
          <motion.span variants={blurReveal} className={`inline-block ${wordClassName ?? ""}`}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
