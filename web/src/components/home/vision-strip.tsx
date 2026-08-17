"use client";

import { SectionContainer } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

const PILLARS = [
  {
    title: "Rooted in tradition",
    description:
      "The guru-shishya parampara lives on. Every lesson connects you to an unbroken lineage of master musicians stretching back centuries.",
  },
  {
    title: "Sitar & sarod",
    description:
      "Two instruments, one profound tradition. Whether you choose the sitar or the sarod, your journey begins with shruti and unfolds through raga.",
  },
  {
    title: "Rhythm & discipline",
    description:
      "Taal is the heartbeat of Indian classical music. We build rhythmic awareness from day one, grounding melody in the cycles of time.",
  },
];

/**
 * Asymmetric editorial layout: a sticky title column on the left, numbered
 * entries separated by hairlines on the right.
 *
 * This replaced a row of three equal icon cards — the most templated pattern on
 * the old page. There is no card chrome here at all; hierarchy comes from the
 * folio numerals, the rules, and the space.
 */
export function VisionStrip() {
  return (
    <SectionContainer bg="cream" id="vision">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Title column */}
        <div className="lg:col-span-4">
          <FadeIn>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">What we teach</p>
              <span className="rule-clay mb-6" />
              <h2 className="font-[family-name:var(--font-display)] text-[2.5rem] leading-[1.05] md:text-5xl font-bold text-ink">
                A practice,
                <br />
                not a syllabus.
              </h2>
            </div>
          </FadeIn>
        </div>

        {/* Entries */}
        <StaggerContainer className="lg:col-span-7 lg:col-start-6" staggerDelay={0.12}>
          {PILLARS.map((item, i) => (
            <StaggerItem key={item.title}>
              <article
                className={
                  "grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 py-8 md:py-10 " +
                  (i > 0 ? "border-t border-ink/10" : "")
                }
              >
                <span className="folio text-3xl md:text-4xl pt-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-[1.75rem] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 measure text-[15px] md:text-base leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionContainer>
  );
}
