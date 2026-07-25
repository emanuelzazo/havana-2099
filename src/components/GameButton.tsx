import { motion } from "motion/react";
import type { ReactNode } from "react";

export function GameButton({
  children,
  icon,
  variant = "primary",
  className,
  onClick,
}: {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full hud-label font-medium tracking-[0.15em] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]";

  const styles =
    variant === "primary"
      ? "bg-white text-black shadow-[0_0_0_rgba(0,229,255,0)] hover:shadow-[0_0_45px_rgba(0,229,255,0.35)] hover:-translate-y-0.5"
      : "glass text-white hover:bg-white/10 hover:-translate-y-0.5";

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`${base} ${styles} ${className ?? ""}`}
    >
      <span>{children}</span>
      {icon && (
        <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </motion.button>
  );
}
