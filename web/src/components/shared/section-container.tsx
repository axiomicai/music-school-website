import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "ivory" | "parchment" | "maroon" | "white" | "cream" | "clay";
  withDivider?: boolean;
  /** Adds paper grain over the section surface. */
  grain?: boolean;
}

export function SectionContainer({
  children,
  className,
  id,
  bg = "ivory",
  withDivider = false,
  grain = true,
}: SectionContainerProps) {
  const bgClasses = {
    ivory: "bg-ivory",
    parchment: "parchment-bg",
    maroon: "bg-maroon-dark text-ivory",
    white: "bg-white",
    cream: "bg-cream",
    clay: "bg-clay text-ivory",
  };

  const dark = bg === "maroon" || bg === "clay";

  return (
    <>
      {withDivider && <div className="tanpura-divider" />}
      <section
        id={id}
        className={cn(
          "relative py-20 md:py-28 lg:py-32",
          bgClasses[bg],
          // Grain is a multiply blend — it only reads on light ground.
          grain && !dark && "grain",
          className
        )}
      >
        <div className="relative z-10 mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          {children}
        </div>
      </section>
    </>
  );
}

/**
 * Editorial section header: tracked-out eyebrow, clay rule, display headline,
 * and a sub-line held to a readable measure.
 *
 * Defaults to LEFT aligned. Centring every header on every section was the most
 * template-looking thing about the previous layout; centring is now opt-in for
 * the few genuine focal moments.
 */
export function SectionHeader({
  title,
  subtitle,
  eyebrow,
  centered = false,
  invert = false,
  className,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  centered?: boolean;
  /** For dark sections — flips ink colours to ivory. */
  invert?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-14 md:mb-16",
        centered ? "text-center" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-4", invert && "text-gold")}>{eyebrow}</p>
      )}

      <span
        className={cn(
          "rule-clay mb-6",
          invert && "bg-gold",
          centered && "mx-auto"
        )}
      />

      <h2
        className={cn(
          "font-[family-name:var(--font-display)] text-[2.5rem] leading-[1.05] md:text-5xl lg:text-[3.5rem] font-bold",
          invert ? "text-ivory" : "text-ink"
        )}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed measure",
            centered && "mx-auto",
            invert ? "text-ivory/70" : "text-ink-soft"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
