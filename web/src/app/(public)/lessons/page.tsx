import { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Clock, HeartHandshake } from "lucide-react";
import {
  JOURNEY_STAGES,
  CURRICULUM_LEVELS,
  GLOSSARY_TERMS,
} from "@/lib/data/demo";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-wrapper";
import { getFees } from "@/lib/queries/fees";
import { CurriculumAccordions } from "./curriculum-accordions";
import { ScheduleClient } from "./schedule-client";

export const metadata: Metadata = {
  title: "Lessons",
  description:
    "Lesson formats, class schedule, syllabus, glossary, and fees at Path of Raga.",
};

export const revalidate = 60;

/* ---------- practice methodology data ---------- */
const PRACTICE_METHODS = [
  {
    name: "Alaap",
    description:
      "Slow, meditative exploration of the raga without rhythm. Develops deep listening, shruti awareness, and emotional connection to each note.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
      </svg>
    ),
  },
  {
    name: "Jod",
    description:
      "Rhythmic pulse enters without tabla. The student learns to generate inner tempo while maintaining melodic flow, building confidence in independent rhythm.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z" />
      </svg>
    ),
  },
  {
    name: "Jhala",
    description:
      "Fast, energetic strumming patterns on the chikari strings. Builds speed, stamina, and the exhilarating climactic energy of a raga performance.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: "Gat",
    description:
      "Composed melodic theme set to a taal cycle, played with tabla accompaniment. The foundation for improvisation, audience dialogue, and concert performance.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
];

/* ---------- journey map ---------- */
function JourneyMap() {
  return (
    <>
      {/* Desktop: horizontal */}
      <div className="hidden md:flex items-start justify-center gap-0 overflow-x-auto pb-4">
        {JOURNEY_STAGES.map((stage, i) => (
          <div key={stage.name} className="flex items-start">
            <div className="flex flex-col items-center text-center max-w-[160px]">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full border-2 border-saffron bg-saffron/10 flex items-center justify-center shadow-md">
                <span className="font-[family-name:var(--font-display)] text-xl lg:text-2xl font-bold text-saffron">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-bold text-maroon">
                {stage.name}
              </h3>
              <p className="mt-1 text-xs lg:text-sm text-maroon-dark/60 leading-snug">
                {stage.description}
              </p>
            </div>

            {/* Arrow connector */}
            {i < JOURNEY_STAGES.length - 1 && (
              <div className="flex items-center mx-2 lg:mx-4 mt-7 lg:mt-9">
                <div className="w-8 lg:w-14 h-px bg-gold" />
                <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-gold" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical */}
      <div className="flex md:hidden flex-col items-center gap-0">
        {JOURNEY_STAGES.map((stage, i) => (
          <div key={stage.name} className="flex flex-col items-center">
            {i > 0 && (
              <div className="flex flex-col items-center">
                <div className="w-px h-6 bg-gold" />
                <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-gold" />
                <div className="w-px h-2 bg-transparent" />
              </div>
            )}
            <div className="flex items-center gap-4 text-left max-w-sm">
              <div className="w-14 h-14 rounded-full border-2 border-saffron bg-saffron/10 flex items-center justify-center shadow-md flex-shrink-0">
                <span className="font-[family-name:var(--font-display)] text-xl font-bold text-saffron">
                  {i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-maroon">
                  {stage.name}
                </h3>
                <p className="mt-0.5 text-sm text-maroon-dark/60 leading-snug">
                  {stage.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- page ---------- */
export default async function LessonsPage() {
  const fees = await getFees();
  const feeTiers = [
    { label: "One-Hour Lesson", price: fees.hourlyRate, note: "Full session" },
    { label: "Half-Hour Lesson", price: fees.halfHourlyRate, note: "Shorter session" },
  ];

  return (
    <>
      {/* Hero banner */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/approach-bg.svg')" }} />
        <div className="absolute inset-0 bg-maroon-dark/40" />
        <div className="relative h-full flex flex-col items-center justify-center gap-4">
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-ivory text-center drop-shadow-lg">
            Lessons
          </h1>
          {/* Jump links — this page absorbed four former tabs, so give people a way down. */}
          <nav aria-label="Lessons sections" className="flex flex-wrap justify-center gap-2 px-4">
            {[
              { href: "#schedule", label: "Schedule" },
              { href: "#syllabus", label: "Syllabus" },
              { href: "#glossary", label: "Glossary" },
              { href: "#fees", label: "Fees" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full border border-gold/50 bg-maroon-dark/40 px-4 py-1.5 text-sm font-medium text-ivory/90 transition-colors hover:bg-saffron/80 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Intro */}
      <SectionContainer bg="parchment">
        <FadeIn>
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80 text-center">
            <p>
              At Path of Raga, we follow the <strong>guru-shishya parampara</strong>{" "}
              &mdash; the ancient tradition of direct transmission from teacher
              to student. This is not a standardized curriculum delivered in a
              classroom; it is a living, adaptive relationship in which the guru
              guides each student according to their unique temperament, pace,
              and musical calling.
            </p>
            <p>
              The parampara ensures that music is not just learned but
              <em> experienced</em>. Through patient listening, careful
              imitation, and guided improvisation, students absorb not only
              notes and rhythms but the very spirit of the raga &mdash; its
              mood, its time, its season, its soul.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Student Journey Map */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="The Student Journey"
            subtitle="Five stages of growth from first note to the concert stage"
          />
        </FadeIn>
        <FadeIn delay={0.2}>
          <JourneyMap />
        </FadeIn>
      </SectionContainer>

      {/* Curriculum Breakdown — the syllabus */}
      <SectionContainer bg="parchment" withDivider id="syllabus">
        <FadeIn>
          <SectionHeader
            title="Syllabus"
            subtitle="Structured progression through the depths of Hindustani classical music"
          />
        </FadeIn>
        <FadeIn delay={0.15}>
          <CurriculumAccordions levels={CURRICULUM_LEVELS} />
        </FadeIn>
      </SectionContainer>

      {/* Practice Methodology */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Practice Methodology"
            subtitle="The four pillars of raga development"
          />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {PRACTICE_METHODS.map((method) => (
            <StaggerItem key={method.name}>
              <div className="bg-white rounded-xl p-5 md:p-6 border border-gold/20 shadow-sm text-center h-full flex flex-col">
                <div className="text-saffron mx-auto mb-3">{method.icon}</div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon mb-2">
                  {method.name}
                </h3>
                <p className="text-sm text-maroon-dark/70 leading-relaxed flex-1">
                  {method.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionContainer>

      {/* Technology Integration */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <SectionHeader
            title="Technology Integration"
            subtitle="Tradition-first teaching enhanced by modern tools"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            <p>
              While the guru-shishya bond is best experienced in person, we
              recognize the realities of Bay Area life. Our online lessons use
              high-quality audio-optimized video conferencing, ensuring that
              Guruji can hear every subtle meend and gamak as clearly as if you
              were in the same room.
            </p>
            <p>
              Students receive recorded lesson summaries, practice assignments
              through our student portal, and access to a growing library of
              reference recordings. We also use slow-motion playback and screen
              annotation during online sessions to highlight fingering and
              technique details.
            </p>
            <p>
              Technology serves the tradition &mdash; never the other way
              around. The core of every lesson remains the timeless exchange
              between guru and shishya.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Group vs Individual */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Lesson Formats"
            subtitle="Choose the format that suits your learning style"
          />
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="max-w-3xl mx-auto overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="pb-4 pr-6 font-[family-name:var(--font-display)] text-lg text-maroon font-bold border-b-2 border-gold/30">
                    &nbsp;
                  </th>
                  <th className="pb-4 px-4 font-[family-name:var(--font-display)] text-lg text-maroon font-bold border-b-2 border-gold/30 text-center">
                    Individual
                  </th>
                  <th className="pb-4 pl-4 font-[family-name:var(--font-display)] text-lg text-maroon font-bold border-b-2 border-gold/30 text-center">
                    Small Group
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base text-maroon-dark/80">
                {[
                  ["Class Size", "1 student", "2-4 students"],
                  ["Duration", "60 or 90 min", "60 min"],
                  ["Curriculum", "Fully personalized", "Level-matched cohort"],
                  ["Pace", "Adapted to you", "Group consensus"],
                  ["Improvisation", "Deep focus", "Jugalbandi practice"],
                  ["Best For", "Serious progression", "Community & motivation"],
                  ["Availability", "In-person & online", "In-person only"],
                ].map(([label, individual, group]) => (
                  <tr key={label} className="border-b border-gold/10">
                    <td className="py-3 pr-6 font-medium text-maroon-dark">
                      {label}
                    </td>
                    <td className="py-3 px-4 text-center">{individual}</td>
                    <td className="py-3 pl-4 text-center">{group}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Class schedule (absorbed from the retired /schedule tab) */}
      <div id="schedule" className="scroll-mt-16">
        <ScheduleClient />
      </div>

      {/* Glossary — awaiting the school's own definitions */}
      <SectionContainer bg="ivory" withDivider id="glossary">
        <FadeIn>
          <SectionHeader
            title="Glossary"
            subtitle="Key terms from the Hindustani classical tradition"
          />
        </FadeIn>
        {GLOSSARY_TERMS.length === 0 ? (
          <FadeIn>
            <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border border-gold/25 bg-white/70 px-8 py-14 text-center">
              <BookOpen className="mb-4 h-10 w-10 text-gold/60" />
              <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon">
                Glossary coming soon
              </p>
              <p className="mt-2 text-sm leading-relaxed text-maroon-dark/60">
                We&rsquo;re compiling definitions for the terms you&rsquo;ll meet
                in lessons &mdash; shruti, swara, taal, gharana and more &mdash;
                written by our teachers rather than borrowed.
              </p>
            </div>
          </FadeIn>
        ) : (
          <StaggerContainer className="mx-auto grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2">
            {GLOSSARY_TERMS.map((entry) => (
              <StaggerItem key={entry.term}>
                <div className="h-full rounded-xl border border-gold/20 bg-white p-5">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-maroon">
                    {entry.term}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-maroon-dark/70">
                    {entry.definition}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </SectionContainer>

      {/* Fees (absorbed from the retired /fees tab) */}
      <SectionContainer bg="parchment" withDivider id="fees">
        <FadeIn>
          <SectionHeader
            title="Fees &amp; Financial Aid"
            subtitle="Honest, simple pricing for one-on-one instruction in Sitar and Sarod"
          />
        </FadeIn>

        <FadeIn>
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {feeTiers.map((t) => (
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
      </SectionContainer>

      {/* CTA */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-ivory mb-4">
              Begin Your Journey
            </h2>
            <p className="text-ivory/70 text-lg mb-8 max-w-xl mx-auto">
              The first step is always the hardest &mdash; and the most
              rewarding. Book a trial lesson and experience the transformative
              power of raga.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            >
              Begin Your Journey
            </Link>
          </div>
        </FadeIn>
      </SectionContainer>
    </>
  );
}
