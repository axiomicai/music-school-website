"use client";

import { Flower2, Music, Circle } from "lucide-react";
import { SectionContainer } from "@/components/shared/section-container";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";

const VISION_ITEMS = [
  {
    icon: Flower2,
    title: "Rooted in Tradition",
    description:
      "The guru-shishya parampara lives on. Every lesson connects you to an unbroken lineage of master musicians stretching back centuries.",
  },
  {
    icon: Music,
    title: "Sitar & Sarod",
    description:
      "Two instruments, one profound tradition. Whether you choose the sitar or the sarod, your journey begins with shruti and unfolds through raga.",
  },
  {
    icon: Circle,
    title: "Rhythm & Discipline",
    description:
      "Taal is the heartbeat of Indian classical music. We build rhythmic awareness from day one, grounding melody in the cycles of time.",
  },
];

export function VisionStrip() {
  return (
    <SectionContainer bg="ivory" id="vision">
      <StaggerContainer
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12"
        staggerDelay={0.15}
      >
        {VISION_ITEMS.map((item) => (
          <StaggerItem key={item.title} className="text-center">
            {/* Gold accent line */}
            <div className="mx-auto mb-6 h-px w-16 bg-gold" />

            {/* Icon */}
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-saffron/10">
              <item.icon
                className="h-8 w-8 text-saffron"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            {/* Text */}
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-maroon-dark/70">
              {item.description}
            </p>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionContainer>
  );
}
