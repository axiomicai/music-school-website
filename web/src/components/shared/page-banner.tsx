import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Sub-page header banner.
 *
 * Replaces the old per-page treatment, which stretched small decorative SVGs
 * (teacher-bg.svg, approach-bg.svg) across a full-width block — they arrived
 * blurry, scaled wrong, and bore no relation to the page. Each page now has a
 * purpose-drawn illustration in /images/banners.
 *
 * The art is decorative, so alt is empty and the heading carries the meaning.
 */
export function PageBanner({
  image,
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  /** File in /images/banners, without extension. */
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const left = align === "left";

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-maroon-dark",
        "min-h-[clamp(20rem,34vw,26rem)] flex items-center",
        className
      )}
    >
      <Image
        src={`/images/banners/${image}.webp`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Scrim: the illustrations are deliberately open in the middle, so this
          only needs to guarantee contrast, not hide the artwork. */}
      <div
        className={cn(
          "absolute inset-0",
          left
            ? "bg-gradient-to-r from-maroon-dark/85 via-maroon-dark/50 to-maroon-dark/15"
            : "bg-maroon-dark/45"
        )}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10 py-20 md:py-24">
        <div className={cn(left ? "max-w-2xl" : "mx-auto max-w-3xl text-center")}>
          {eyebrow && (
            <p className={cn("eyebrow text-gold mb-4")}>{eyebrow}</p>
          )}

          <span className={cn("rule-clay bg-gold mb-6", !left && "mx-auto")} />

          <h1 className="font-[family-name:var(--font-display)] text-[2.75rem] leading-[1.02] sm:text-5xl md:text-6xl lg:text-[4rem] font-bold text-ivory">
            {title}
          </h1>

          {subtitle && (
            <p
              className={cn(
                "mt-5 text-lg leading-relaxed text-ivory/75 measure",
                !left && "mx-auto"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
