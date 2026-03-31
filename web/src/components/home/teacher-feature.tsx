"use client";

import Link from "next/link";
import { TEACHER } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";

export function TeacherFeature() {
  return (
    <SectionContainer bg="parchment" withDivider id="teacher">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left - Circular placeholder with mandala border */}
        <FadeIn direction="left">
          <div className="mx-auto lg:mx-0 max-w-sm">
            <div className="relative mx-auto aspect-square w-64 sm:w-72 md:w-80">
              {/* Mandala border rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-gold/40 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-3 rounded-full border border-saffron/30 animate-[spin_45s_linear_infinite_reverse]" />
              <div className="absolute inset-6 rounded-full border border-dashed border-gold/20 animate-[spin_90s_linear_infinite]" />

              {/* Inner circle placeholder */}
              <div className="absolute inset-8 rounded-full bg-maroon/10 flex items-center justify-center overflow-hidden">
                <span className="font-[family-name:var(--font-display)] text-5xl text-maroon/30 select-none">
                  {TEACHER.name.charAt(0)}
                </span>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Right - Teacher info */}
        <FadeIn direction="right" delay={0.2}>
          <div className="border-l-4 border-saffron pl-6 sm:pl-8">
            <SectionHeader
              title={TEACHER.name}
              subtitle={TEACHER.title}
              centered={false}
              className="mb-6"
            />

            <p className="text-base leading-relaxed text-maroon-dark/80">
              {TEACHER.bio[0]}
            </p>

            {/* Lineage breadcrumb */}
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark mb-3">
                Lineage
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm text-maroon-dark/70">
                {TEACHER.lineage.map((ancestor, i) => (
                  <span key={ancestor} className="flex items-center gap-2">
                    <span
                      className={
                        i === TEACHER.lineage.length - 1
                          ? "font-semibold text-saffron"
                          : ""
                      }
                    >
                      {ancestor}
                    </span>
                    {i < TEACHER.lineage.length - 1 && (
                      <span className="text-gold" aria-hidden="true">
                        &rarr;
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/teacher"
              className="mt-8 inline-flex items-center gap-2 text-saffron font-semibold hover:text-saffron-dark transition-colors"
              aria-label="View full profile of the teacher"
            >
              View Full Profile
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </FadeIn>
      </div>
    </SectionContainer>
  );
}
