export function HudLabel({
  index,
  label,
  className,
  indexClassName,
}: {
  index: string;
  label: string;
  className?: string;
  indexClassName?: string;
}) {
  return (
    <div className={`flex items-center gap-3 hud-label text-[color:var(--color-muted)] ${className ?? ""}`}>
      <span className={indexClassName ?? "opacity-70"}>[{index}]</span>
      <span className="h-px w-8 bg-current opacity-30" />
      <span>{label}</span>
    </div>
  );
}
