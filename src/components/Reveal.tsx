import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { blurReveal, viewportOnce } from "../lib/variants";

export function Reveal({
  children,
  variants = blurReveal,
  className,
  delay = 0,
}: {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
