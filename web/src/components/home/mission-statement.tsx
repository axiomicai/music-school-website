import { MISSION } from "@/lib/data/demo";
import { SectionContainer } from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";

/**
 * The mission, moved onto the homepage from the retired /vision tab.
 *
 * Editorial treatment: an offset pull-quote in the display face, then body copy
 * held to a reading measure with a drop cap. Deliberately left-aligned and
 * asymmetric rather than the centred block it started as.
 */
export function MissionStatement() {
  return (
    <SectionContainer bg="parchment" id="mission">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <FadeIn>
            <p className="eyebrow mb-4">Our mission</p>
            <span className="rule-clay mb-6" />
            <p className="font-[family-name:var(--font-display)] text-[1.75rem] md:text-[2rem] leading-[1.2] font-bold text-clay">
              {MISSION.statement}
            </p>
          </FadeIn>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <FadeIn delay={0.12}>
            <div className="measure-wide space-y-6 text-[17px] leading-[1.75] text-ink-soft">
              {MISSION.body.map((paragraph, i) => (
                <p
                  key={paragraph.slice(0, 32)}
                  className={i === 0 ? "dropcap" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
