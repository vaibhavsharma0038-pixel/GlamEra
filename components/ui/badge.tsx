import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border border-accent/40 bg-accent/12 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary dark:text-cream",
        className
      )}
    >
      {children}
    </span>
  );
}
