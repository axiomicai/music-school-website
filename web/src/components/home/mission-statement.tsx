import { MISSION } from "@/lib/data/demo";
import { SectionContainer } from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";

/**
 * The mission, moved onto the homepage from the retired /vision tab so it is
 * the first thing a visitor reads after the hero.
 */
export function MissionStatement() {
  return (
    <SectionContainer bg="ivory" id="mission" withDivider>
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <div className="mx-auto mb-6 h-px w-16 bg-gold" />
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-maroon">
            {MISSION.heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-8 font-[family-name:var(--font-display)] text-xl md:text-2xl leading-relaxed text-saffron-dark italic">
            {MISSION.statement}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-8 space-y-4">
            {MISSION.body.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-base md:text-lg leading-relaxed text-maroon-dark/75"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </FadeIn>
      </div>
    </SectionContainer>
  );
}
