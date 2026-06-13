"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { DEMO_TESTIMONIALS } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { StaggerContainer, StaggerItem, ScaleOnHover } from "@/components/shared/motion-wrapper";
import { cn } from "@/lib/utils";

export function TestimonialsStrip() {
  const testimonials = DEMO_TESTIMONIALS.slice(0, 3);

  return (
    <SectionContainer bg="ivory" withDivider id="testimonials">
      <SectionHeader
        title="What Our Students Say"
        subtitle="Voices from the Path of Raga community"
      />

      {/* Mobile: horizontal scroll, Desktop: 3-column grid */}
      <StaggerContainer
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible md:pb-0"
        staggerDelay={0.15}
      >
        {testimonials.map((testimonial) => (
          <StaggerItem
            key={testimonial.name}
            className="min-w-[300px] snap-center md:min-w-0"
          >
            <ScaleOnHover>
              <div className="rounded-xl bg-maroon p-6 text-ivory shadow-md h-full flex flex-col">
                {/* Star rating */}
                <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "h-4 w-4",
                        i < testimonial.rating
                          ? "fill-gold text-gold"
                          : "text-ivory/30"
                      )}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="flex-1 text-sm leading-relaxed text-ivory/90 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="mt-5 pt-4 border-t border-ivory/15">
                  <p className="font-semibold text-gold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-ivory/60 mt-1">
                    {testimonial.instrument} &middot; {testimonial.level}
                  </p>
                </div>
              </div>
            </ScaleOnHover>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <div className="mt-10 text-center">
        <Link
          href="/testimonials"
          className="text-saffron font-semibold hover:text-saffron-dark transition-colors inline-flex items-center gap-2"
          aria-label="View all testimonials"
        >
          View All Testimonials
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </SectionContainer>
  );
}
