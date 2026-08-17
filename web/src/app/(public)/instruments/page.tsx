import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ScrollText } from "lucide-react";
import { getInstruments } from "@/lib/queries/instruments";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";
import { PageBanner } from "@/components/shared/page-banner";

export const metadata: Metadata = {
  title: "Instruments",
  description:
    "The Sitar and the Sarod — the two instruments taught at Path of Raga.",
};

/**
 * Renders admin-authored long-form text. Blank lines separate paragraphs —
 * the same convention the admin editor tells the school to use.
 */
function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return (
    <div className="measure-wide space-y-5 text-[17px] leading-[1.75] text-ink-soft">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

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

export const revalidate = 60;

export default async function InstrumentsPage() {
  const INSTRUMENTS = await getInstruments();

  return (
    <>
      <PageBanner
        image="instruments"
        eyebrow="Sitar &amp; sarod"
        title="Instruments"
        subtitle="Two instruments, one profound tradition."
      />

      {INSTRUMENTS.map((instrument, i) => (
        <SectionContainer
          key={instrument.slug}
          id={instrument.slug}
          bg={i % 2 === 0 ? "parchment" : "ivory"}
          withDivider={i > 0}
        >
          <FadeIn>
            {/* 4/7 split rather than 50/50 — the write-ups are long-form now,
                and half a page is too narrow a measure to read comfortably. */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/25 bg-maroon-dark/5 lg:sticky lg:top-28">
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
                <p className="eyebrow mb-3">{`0${i + 1}`}</p>
                <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-ink">
                  {instrument.name}
                </h2>
                <p className="mt-2 text-lg text-clay font-medium">
                  {instrument.tagline}
                </p>
                <span className="rule-clay mt-6" />

                <h3 className="mt-8 font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
                  Description
                </h3>
                <div className="mt-4">
                  {instrument.description ? (
                    <Prose text={instrument.description} />
                  ) : (
                    <AwaitingCopy label="Description" />
                  )}
                </div>

                <h3 className="mt-10 font-[family-name:var(--font-display)] text-2xl font-bold text-ink">
                  History
                </h3>
                <div className="mt-4">
                  {instrument.history ? (
                    <Prose text={instrument.history} />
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
