import { motion } from "motion/react";

export function GlowField({
  className,
  colors = ["var(--color-cyan)", "var(--color-magenta)"],
}: {
  className?: string;
  colors?: [string, string];
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden will-change-transform ${className ?? ""}`}>
      <motion.div
        className="absolute w-[60vw] h-[60vw] rounded-full opacity-25 blur-[130px]"
        style={{ background: `radial-gradient(circle, ${colors[0]}, transparent 70%)`, top: "-15%", left: "-10%" }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[50vw] h-[50vw] rounded-full opacity-20 blur-[130px]"
        style={{ background: `radial-gradient(circle, ${colors[1]}, transparent 70%)`, bottom: "-15%", right: "-10%" }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
