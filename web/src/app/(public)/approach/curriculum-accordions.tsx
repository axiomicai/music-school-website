"use client";

import { AccordionCard } from "@/components/shared/accordion-card";

interface CurriculumLevel {
  level: string;
  subtitle: string;
  duration: string;
  topics: string[];
}

export function CurriculumAccordions({
  levels,
}: {
  levels: CurriculumLevel[];
}) {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {levels.map((lvl, i) => (
        <AccordionCard
          key={lvl.level}
          title={lvl.level}
          subtitle={lvl.subtitle}
          badge={lvl.duration}
          defaultOpen={i === 0}
        >
          <ul className="space-y-2">
            {lvl.topics.map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-2 text-sm md:text-base text-maroon-dark/80"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-saffron flex-shrink-0" />
                {topic}
              </li>
            ))}
          </ul>
        </AccordionCard>
      ))}
    </div>
  );
}
