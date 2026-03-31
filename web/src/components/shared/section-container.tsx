import { cn } from "@/lib/utils";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "ivory" | "parchment" | "maroon" | "white";
  withDivider?: boolean;
}

export function SectionContainer({
  children,
  className,
  id,
  bg = "ivory",
  withDivider = false,
}: SectionContainerProps) {
  const bgClasses = {
    ivory: "bg-ivory",
    parchment: "parchment-bg",
    maroon: "bg-maroon-dark text-ivory",
    white: "bg-white",
  };

  return (
    <>
      {withDivider && <div className="tanpura-divider" />}
      <section
        id={id}
        className={cn("py-16 md:py-20 lg:py-24", bgClasses[bg], className)}
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          {children}
        </div>
      </section>
    </>
  );
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className,
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-maroon">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-maroon-dark/70 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
