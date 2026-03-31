"use client";

import { useState } from "react";
import { Star, MessageSquarePlus } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { DEMO_TESTIMONIALS } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

type InstrumentFilter = "All" | "Sitar" | "Sarod";
type LevelFilter = "All" | "Beginner" | "Intermediate" | "Advanced";

export function TestimonialsClient() {
  const [instrument, setInstrument] = useState<InstrumentFilter>("All");
  const [level, setLevel] = useState<LevelFilter>("All");
  const [showSubmitNote, setShowSubmitNote] = useState(false);

  const filtered = DEMO_TESTIMONIALS.filter((t) => {
    if (instrument !== "All" && t.instrument !== instrument) return false;
    if (level !== "All" && t.level !== level) return false;
    return true;
  });

  const featured = DEMO_TESTIMONIALS[0];

  return (
    <>
      {/* Featured Testimonial */}
      <SectionContainer bg="parchment">
        <FadeIn>
          <div className="max-w-4xl mx-auto text-center py-8">
            <div className="tanpura-divider mb-8 max-w-xs mx-auto" />
            <blockquote className="font-[family-name:var(--font-display)] text-2xl md:text-3xl lg:text-4xl italic text-maroon leading-relaxed">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <div className="tanpura-divider mt-8 mb-6 max-w-xs mx-auto" />
            <div className="flex items-center justify-center gap-2 text-sm text-maroon-dark/70">
              <span className="font-semibold text-saffron">{featured.name}</span>
              <span>&middot;</span>
              <span>{featured.instrument}</span>
              <span>&middot;</span>
              <span>{featured.level}</span>
              <span>&middot;</span>
              <span>{featured.years} years</span>
            </div>
            <div className="flex justify-center gap-1 mt-3">
              {Array.from({ length: featured.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
              ))}
            </div>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Filter + Grid */}
      <SectionContainer withDivider>
        <SectionHeader
          title="Student Stories"
          subtitle="Hear from our community of learners across all levels and instruments"
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          <div className="flex gap-2">
            <span className="text-sm font-medium text-maroon-dark/60 self-center mr-1">Instrument:</span>
            {(["All", "Sitar", "Sarod"] as InstrumentFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setInstrument(f)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                  instrument === f
                    ? "bg-saffron text-white"
                    : "bg-ivory-dark text-maroon-dark/70 hover:bg-saffron/10"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <span className="text-sm font-medium text-maroon-dark/60 self-center mr-1">Level:</span>
            {(["All", "Beginner", "Intermediate", "Advanced"] as LevelFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setLevel(f)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                  level === f
                    ? "bg-teal text-white"
                    : "bg-ivory-dark text-maroon-dark/70 hover:bg-teal/10"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <StaggerContainer className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((testimonial, i) => (
            <StaggerItem key={i} className="break-inside-avoid">
              <div className="rounded-xl border border-gold/20 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-maroon-dark/80 leading-relaxed mb-4">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3 pt-3 border-t border-gold/10">
                  <div className="w-8 h-8 rounded-full bg-maroon text-ivory flex items-center justify-center text-sm font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-maroon">{testimonial.name}</p>
                    <p className="text-xs text-maroon-dark/50">
                      {testimonial.instrument} &middot; {testimonial.level} &middot; {testimonial.city} &middot; {testimonial.years}yr
                    </p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <p className="text-center text-maroon-dark/50 py-12">
            No testimonials match your filters. Try adjusting your selection.
          </p>
        )}

        <div className="text-center mt-12">
          <button
            onClick={() => setShowSubmitNote(true)}
            className="inline-flex items-center gap-2 bg-maroon hover:bg-maroon-dark text-ivory px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <MessageSquarePlus className="h-4 w-4" />
            Submit Your Story
          </button>
          {showSubmitNote && (
            <p className="mt-4 text-sm text-maroon-dark/60 bg-gold/10 inline-block px-4 py-2 rounded-lg">
              Coming soon &mdash; testimonial submissions will be available when the school portal launches.
            </p>
          )}
        </div>
      </SectionContainer>
    </>
  );
}
