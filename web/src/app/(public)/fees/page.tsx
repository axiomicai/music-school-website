import type { Metadata } from "next";
import Link from "next/link";
import { Clock, HeartHandshake } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";
import { getFees } from "@/lib/queries/fees";

export const metadata: Metadata = {
  title: "Fees & Financial Aid",
  description:
    "Lesson rates and our financial-aid / work-trade policy at Path of Raga.",
};

export const revalidate = 60;

export default async function FeesPage() {
  const fees = await getFees();

  const tiers = [
    { label: "One-Hour Lesson", price: fees.hourlyRate, note: "Full session" },
    { label: "Half-Hour Lesson", price: fees.halfHourlyRate, note: "Shorter session" },
  ];

  return (
    <SectionContainer bg="parchment">
      <SectionHeader
        title="Fees & Financial Aid"
        subtitle="Honest, simple pricing for one-on-one instruction in Sitar and Sarod"
      />

      <FadeIn>
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          {tiers.map((t) => (
            <div
              key={t.label}
              className="relative overflow-hidden rounded-2xl border border-gold/30 bg-white p-8 text-center shadow-sm"
            >
              <div className="absolute inset-0 alpona-overlay-ink opacity-[0.07]" />
              <div className="relative">
                <Clock className="mx-auto mb-3 h-7 w-7 text-saffron/70" />
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon">
                  {t.label}
                </h3>
                <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold text-maroon-dark">
                  ${t.price}
                </p>
                <p className="mt-1 text-sm text-maroon-dark/50">{t.note}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Financial aid / work-trade */}
      {fees.policyText && (
        <FadeIn>
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-teal/20 bg-teal/5 p-8">
            <div className="mb-3 flex items-center gap-3">
              <HeartHandshake className="h-6 w-6 text-teal" />
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-teal-dark">
                Financial Aid &amp; Work-Trade
              </h3>
            </div>
            <p className="whitespace-pre-line leading-relaxed text-maroon-dark/75">
              {fees.policyText}
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-teal-dark"
            >
              Reach Out
            </Link>
          </div>
        </FadeIn>
      )}

      <div className="tanpura-divider mx-auto mt-14 max-w-md" />
      <p className="mt-6 text-center text-sm text-maroon-dark/50">
        Have a question about lessons or scheduling?{" "}
        <Link href="/contact" className="text-saffron hover:underline">
          Get in touch
        </Link>
        .
      </p>
    </SectionContainer>
  );
}
