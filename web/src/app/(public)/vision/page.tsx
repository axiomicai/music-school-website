import { Metadata } from "next";
import Link from "next/link";
import { TEACHER, SCHOOL } from "@/lib/data/demo";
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
  title: "Our Vision",
};

/* ---------- pull quote component ---------- */
function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <figure className="my-16 md:my-20 max-w-3xl mx-auto text-center px-4">
      <div className="tanpura-divider mb-8" />
      <blockquote className="font-[family-name:var(--font-display)] text-2xl md:text-3xl lg:text-4xl italic text-saffron leading-relaxed">
        {children}
      </blockquote>
      <div className="tanpura-divider mt-8" />
    </figure>
  );
}

/* ---------- lineage timeline ---------- */
function LineageTimeline() {
  const lineage = TEACHER.lineage;

  return (
    <div className="w-full overflow-x-auto pb-4 -mx-4 px-4">
      <div className="flex items-center justify-start md:justify-center min-w-max gap-0">
        {lineage.map((name, i) => (
          <div key={name} className="flex items-center">
            {/* Node */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-gold bg-ivory flex items-center justify-center shadow-md">
                <span className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-maroon">
                  {name.charAt(0)}
                </span>
              </div>
              <p className="mt-3 text-sm md:text-base font-semibold text-maroon-dark text-center max-w-[140px] leading-tight">
                {name}
              </p>
              {i === lineage.length - 1 && (
                <span className="mt-1 text-xs text-saffron font-medium">
                  Present
                </span>
              )}
            </div>

            {/* Connecting arrow */}
            {i < lineage.length - 1 && (
              <div className="flex items-center mx-3 md:mx-5 -mt-6">
                <div className="w-10 md:w-16 h-px bg-gold" />
                <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-gold" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function VisionPage() {
  return (
    <main>
      {/* Vision hero banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/vision-header.svg')" }} />
        <div className="absolute inset-0 bg-maroon-dark/50" />
        <div className="relative h-full flex items-center justify-center">
          <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-ivory text-center drop-shadow-lg">
            Our Vision
          </h1>
        </div>
      </div>

      {/* Opening */}
      <SectionContainer bg="parchment">
        <FadeIn>
          <div className="max-w-3xl mx-auto text-lg md:text-xl leading-relaxed text-maroon-dark/80">
            <p className="first-letter:text-6xl first-letter:font-[family-name:var(--font-display)] first-letter:font-bold first-letter:text-saffron first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Music, in the Indian classical tradition, is not mere entertainment
              &mdash; it is sadhana, a disciplined spiritual practice that
              connects the individual soul to the universal. At {SCHOOL.name}, we
              believe that every student who picks up a sitar or sarod is
              continuing an unbroken lineage of sonic exploration that stretches
              back thousands of years. Our school exists to nurture that
              connection in the heart of the Bay Area, making the profound
              depths of Hindustani classical music accessible to seekers of all
              backgrounds.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Our Mission */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Our Mission"
            subtitle="Preserving tradition, inspiring the next generation"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            <p>
              {SCHOOL.name} was founded with a singular purpose: to create an
              authentic gurukul experience in Fremont, California &mdash; a
              space where the ancient art of raga is transmitted with the same
              care, patience, and devotion that has sustained it for centuries.
            </p>
            <p>
              We welcome students of every age and background &mdash; from
              curious beginners hearing their first alaap to advancing musicians
              preparing for the concert stage. Whether you seek personal
              enrichment, cultural connection, or serious artistic development,
              our mission is to guide you on a transformative musical journey.
            </p>
            <p>
              Every lesson at {SCHOOL.name} is more than instruction &mdash; it
              is an invitation to join a living tradition, to become a vessel
              through which centuries of musical wisdom continue to flow.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Pull Quote */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <PullQuote>
            &ldquo;The raga is not learned &mdash; it is awakened. The guru does
            not give knowledge; the guru reveals what was always within.&rdquo;
          </PullQuote>
        </FadeIn>
      </SectionContainer>

      {/* Guru-Shishya Tradition */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <SectionHeader
            title="The Guru-Shishya Tradition"
            subtitle="An unbroken chain of master and disciple"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            <p>
              The guru-shishya parampara &mdash; the lineage from teacher to
              student &mdash; is the beating heart of Indian classical music.
              For millennia, ragas have been passed not through textbooks or
              recordings, but through the intimate, living transmission between
              a master and a devoted student.
            </p>
            <p>
              In this tradition, the guru does not merely teach notes and
              techniques. The guru shapes the student&apos;s ear, refines their
              sensitivity to shruti (microtonal intervals), and cultivates the
              inner stillness from which true improvisation arises. The
              relationship is one of trust, respect, and deep musical
              communion.
            </p>
            <p>
              At {SCHOOL.name}, we honour this ancient bond. Our teaching is
              rooted in one-on-one mentorship, personalized curriculum, and the
              understanding that each student&apos;s musical journey is unique.
              The raga unfolds differently for every soul &mdash; and we are here
              to guide that unfolding.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Lineage Timeline */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Musical Lineage"
            subtitle="Our unbroken chain from the masters of Maihar"
          />
        </FadeIn>
        <FadeIn delay={0.2}>
          <LineageTimeline />
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="mt-8 text-center text-sm md:text-base text-maroon-dark/60 max-w-2xl mx-auto">
            The Maihar gharana, founded by the legendary Ustad Allauddin Khan,
            is one of the most influential schools of Hindustani classical music.
            Our Guruji carries this lineage forward, ensuring its teachings
            remain vibrant and alive.
          </p>
        </FadeIn>
      </SectionContainer>

      {/* Why Fremont / Bay Area */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <SectionHeader
            title="Why Fremont & the Bay Area"
            subtitle="Where tradition meets the spirit of innovation"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            <p>
              Fremont is home to one of the largest Indian diaspora communities
              in the United States. Families here carry deep cultural memories
              of ragas heard in childhood &mdash; the morning Bhairav, the
              evening Yaman, the monsoon Megh. {SCHOOL.name} exists to transform
              that nostalgia into active practice, offering a place where those
              melodies can be learned, lived, and passed to the next generation.
            </p>
            <p>
              The Bay Area itself is a place of seekers &mdash; people drawn to
              mindfulness, craft, and deep learning. Indian classical music,
              with its meditative alaaps and intricate taal cycles, resonates
              powerfully with this culture. We welcome students from all
              backgrounds who feel called to explore the depths of raga.
            </p>
            <p>
              Whether you live in Fremont, San Jose, Palo Alto, or beyond,
              {SCHOOL.name} offers both in-person and online instruction to
              ensure the music is always within reach.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Commitment to Preservation */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <SectionHeader
            title="Our Commitment to Preservation"
            subtitle="Safeguarding a living heritage for future generations"
          />
          <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg leading-relaxed text-maroon-dark/80">
            <p>
              In 2003, UNESCO recognized the tradition of Vedic chanting as a
              Masterpiece of the Oral and Intangible Heritage of Humanity.
              Indian classical music, with its oral tradition of raga
              transmission, carries a similar weight of cultural significance.
              It is a living art form that exists only as long as there are
              gurus to teach and shishyas to learn.
            </p>
            <p>
              At {SCHOOL.name}, preservation is not a passive act &mdash; it is
              our daily practice. We document rare compositions, record
              teaching sessions for archival, and actively cultivate the next
              generation of performers and teachers. Every student who learns a
              raga becomes a guardian of that raga&apos;s continued existence.
            </p>
            <p>
              We are committed to ensuring that the sublime art of Hindustani
              classical music &mdash; its ragas, its rhythms, its philosophy
              &mdash; continues to thrive, not as a museum piece, but as a
              living, breathing practice that transforms lives.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* UNESCO Badge */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-3 bg-ivory/10 border border-gold/30 rounded-full px-6 py-3 mb-6">
              <svg
                className="w-6 h-6 text-gold flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A8.966 8.966 0 013 12c0-1.264.26-2.466.73-3.56"
                />
              </svg>
              <span className="text-sm font-medium text-gold">
                UNESCO Intangible Cultural Heritage Context
              </span>
            </div>
            <p className="text-ivory/80 text-base md:text-lg leading-relaxed">
              Indian classical music is recognized globally as one of
              humanity&apos;s most sophisticated artistic traditions. By
              studying at {SCHOOL.name}, you become part of the effort to
              preserve and transmit this irreplaceable cultural heritage.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* CTA */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-maroon mb-4">
              Begin Your Journey
            </h2>
            <p className="text-maroon-dark/70 text-lg mb-8 max-w-xl mx-auto">
              Whether you are a complete beginner or an experienced musician,
              there is a place for you at {SCHOOL.name}.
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
