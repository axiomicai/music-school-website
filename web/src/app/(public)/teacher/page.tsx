import { Metadata } from "next";
import Link from "next/link";
import { TEACHER } from "@/lib/data/demo";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-wrapper";

export const metadata: Metadata = {
  title: "Teacher Profile",
};

/* ---------- lineage tree (vertical SVG-styled) ---------- */
function LineageTree() {
  const lineage = TEACHER.lineage;

  return (
    <div className="flex flex-col items-center gap-0">
      {lineage.map((name, i) => (
        <div key={name} className="flex flex-col items-center">
          {/* Connecting line from above */}
          {i > 0 && (
            <div className="w-px h-8 md:h-10 bg-gold" />
          )}

          {/* Node */}
          <div className="relative flex flex-col items-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-gold bg-ivory flex items-center justify-center shadow-lg">
              <span className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-maroon">
                {name.charAt(0)}
              </span>
            </div>
            <p className="mt-2 text-sm md:text-base font-semibold text-maroon-dark text-center max-w-[200px]">
              {name}
            </p>
            {i === 0 && (
              <span className="text-xs text-gold mt-0.5">Founder, Maihar Gharana</span>
            )}
            {i === lineage.length - 1 && (
              <span className="text-xs text-saffron font-medium mt-0.5">Present</span>
            )}
          </div>

          {/* Downward arrow for non-last items */}
          {i < lineage.length - 1 && (
            <div className="flex flex-col items-center mt-1">
              <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-gold" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- page ---------- */
export default function TeacherPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-maroon-dark to-teal-dark py-20 md:py-28 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/images/teacher-bg.svg')" }} />
        <div className="absolute inset-0 alpona-overlay opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-gold/50 bg-maroon/30 mx-auto mb-8 flex items-center justify-center">
              <span className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-gold">
                {TEACHER.name.charAt(0)}
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              {TEACHER.name}
            </h1>
            <p className="text-gold text-lg md:text-xl tracking-wide">
              {TEACHER.title}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Biography */}
      <SectionContainer bg="parchment">
        <FadeIn>
          <SectionHeader
            title="Biography"
            subtitle="Three decades of devotion to the Hindustani classical tradition"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            {TEACHER.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Credentials Grid */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Credentials"
            subtitle="A lifetime of practice, performance, and teaching"
          />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {TEACHER.credentials.map((cred) => (
            <StaggerItem key={cred.label}>
              <div className="bg-white rounded-xl p-5 md:p-6 border border-gold/20 shadow-sm text-center">
                <div className="text-2xl md:text-3xl font-bold text-saffron font-[family-name:var(--font-display)] mb-1">
                  {cred.value}
                </div>
                <div className="text-sm text-maroon-dark/60 font-medium">
                  {cred.label}
                </div>
                <div className="mt-3 h-0.5 w-8 bg-gold/40 mx-auto rounded-full" />
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionContainer>

      {/* Lineage Chart */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <SectionHeader
            title="Lineage"
            subtitle="An unbroken chain from the masters of Maihar"
          />
        </FadeIn>
        <FadeIn delay={0.2}>
          <LineageTree />
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="mt-8 text-center text-sm md:text-base text-maroon-dark/60 max-w-2xl mx-auto">
            The Maihar gharana represents one of the most complete systems of
            Hindustani classical music education. Each link in this chain
            transmitted not just technique, but the soul of the music.
          </p>
        </FadeIn>
      </SectionContainer>

      {/* Media Section */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Watch & Listen"
            subtitle="Performances and teaching moments"
          />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {["Raga Yaman - Evening Performance", "Teaching Session - Alaap Development"].map(
            (title) => (
              <StaggerItem key={title}>
                <div className="relative aspect-video bg-maroon-dark/90 rounded-xl overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 alpona-overlay opacity-10" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    {/* Play button */}
                    <div className="w-16 h-16 rounded-full bg-saffron/90 flex items-center justify-center shadow-lg group-hover:bg-saffron transition-colors group-hover:scale-110 transform duration-200">
                      <svg
                        className="w-7 h-7 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-ivory/80 text-sm font-medium">
                      {title}
                    </span>
                  </div>
                  <span className="sr-only">Play video: {title}</span>
                </div>
              </StaggerItem>
            )
          )}
        </StaggerContainer>
      </SectionContainer>

      {/* Photo Gallery Placeholder */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <SectionHeader
            title="Gallery"
            subtitle="Moments from lessons, concerts, and the gurukul"
          />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            "Morning raga session",
            "Annual concert performance",
            "Student recital",
            "Sitar craftsmanship",
          ].map((caption) => (
            <StaggerItem key={caption}>
              <div className="aspect-square bg-maroon-dark/10 rounded-xl overflow-hidden border border-gold/10 flex flex-col items-center justify-center p-4 gap-2">
                <svg
                  className="w-10 h-10 text-gold/40"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
                  />
                </svg>
                <span className="text-xs text-maroon-dark/50 text-center">
                  {caption}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-ivory mb-4">
              Book a Trial Lesson
            </h2>
            <p className="text-ivory/70 text-lg mb-8 max-w-xl mx-auto">
              Experience the guru-shishya tradition first-hand. One session is
              all it takes to feel the difference.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            >
              Book a Trial Lesson
            </Link>
          </div>
        </FadeIn>
      </SectionContainer>
    </main>
  );
}
