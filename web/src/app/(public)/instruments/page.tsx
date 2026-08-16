import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollText } from "lucide-react";
import { INSTRUMENTS } from "@/lib/data/demo";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";

export const metadata: Metadata = {
  title: "Instruments",
  description:
    "The Sitar and the Sarod — the two instruments taught at Path of Raga.",
};

/** Placeholder shown until the school supplies its own copy. */
function AwaitingCopy({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-dashed border-gold/40 bg-ivory/60 px-5 py-6">
      <ScrollText className="mt-0.5 h-5 w-5 flex-shrink-0 text-gold/70" />
      <p className="text-sm leading-relaxed text-maroon-dark/60">
        {label} coming soon — written by our teachers rather than borrowed.
      </p>
    </div>
  );
}

export default function InstrumentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-maroon-dark via-maroon to-teal-dark py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 alpona-overlay opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              Instruments
            </h1>
            <p className="text-gold text-lg md:text-xl tracking-wide max-w-2xl mx-auto">
              Two instruments, one profound tradition.
            </p>
          </FadeIn>
        </div>
      </section>

      {INSTRUMENTS.map((instrument, i) => (
        <SectionContainer
          key={instrument.slug}
          id={instrument.slug}
          bg={i % 2 === 0 ? "parchment" : "ivory"}
          withDivider={i > 0}
        >
          <FadeIn>
            <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 lg:grid-cols-2">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/25 bg-maroon-dark/5">
                <Image
                  src={instrument.image}
                  alt={`The ${instrument.name}`}
                  fill
                  unoptimized={instrument.image.endsWith(".svg")}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Copy */}
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-maroon">
                  {instrument.name}
                </h2>
                <p className="mt-2 text-gold-dark font-medium">
                  {instrument.tagline}
                </p>
                <div className="mt-6 h-px w-16 bg-gold" />

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold text-maroon">
                  Description
                </h3>
                <div className="mt-3">
                  {instrument.description ? (
                    <p className="text-base leading-relaxed text-maroon-dark/80">
                      {instrument.description}
                    </p>
                  ) : (
                    <AwaitingCopy label="Description" />
                  )}
                </div>

                <h3 className="mt-8 font-[family-name:var(--font-display)] text-xl font-semibold text-maroon">
                  History
                </h3>
                <div className="mt-3">
                  {instrument.history ? (
                    <p className="text-base leading-relaxed text-maroon-dark/80">
                      {instrument.history}
                    </p>
                  ) : (
                    <AwaitingCopy label="History" />
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        </SectionContainer>
      ))}

      {/* CTA */}
      <SectionContainer bg="maroon" withDivider>
        <FadeIn>
          <div className="text-center">
            <SectionHeader
              title="Not sure which to choose?"
              subtitle="Most students know within one lesson. Come and try both."
              className="[&>h2]:text-ivory [&>p]:text-ivory/70 mb-8"
            />
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            >
              Book a Trial Lesson
            </Link>
          </div>
        </FadeIn>
      </SectionContainer>
    </>
  );
}
