import { Metadata } from "next";
import Link from "next/link";
import { TEACHERS, LINEAGE, type TeacherProfile } from "@/lib/data/demo";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import {
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/shared/motion-wrapper";
import { VideoGrid } from "@/components/shared/video-grid";
import { getVideos } from "@/lib/queries/videos";

export const metadata: Metadata = {
  title: "Teachers",
  description:
    "Meet the instructors of Path of Raga and the Maihar lineage they carry forward.",
};

export const revalidate = 60;

/* ---------- lineage tree (vertical) ---------- */
function LineageTree() {
  return (
    <div className="flex flex-col items-center gap-0">
      {LINEAGE.map((name, i) => (
        <div key={name} className="flex flex-col items-center">
          {i > 0 && <div className="w-px h-8 md:h-10 bg-gold" />}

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
            {i === LINEAGE.length - 1 && (
              <span className="text-xs text-saffron font-medium mt-0.5">Present</span>
            )}
          </div>

          {i < LINEAGE.length - 1 && (
            <div className="flex flex-col items-center mt-1">
              <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-gold" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/* ---------- one teacher ---------- */
function TeacherProfileCard({
  teacher,
  reversed,
}: {
  teacher: TeacherProfile;
  reversed: boolean;
}) {
  return (
    <div
      id={teacher.slug}
      className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-start scroll-mt-24"
    >
      {/* Portrait medallion */}
      <div className={reversed ? "lg:order-2" : undefined}>
        <div className="mx-auto w-40 h-40 md:w-52 md:h-52 rounded-full border-4 border-gold/40 bg-gradient-to-br from-maroon to-teal-dark flex items-center justify-center shadow-lg">
          <span className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold text-gold">
            {teacher.name.charAt(0)}
          </span>
        </div>
        <p className="mt-4 text-center text-sm font-medium text-saffron">
          {teacher.instrument}
        </p>
      </div>

      <div className={reversed ? "lg:order-1" : undefined}>
        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-maroon">
          {teacher.name}
        </h3>
        <p className="mt-1 text-gold-dark font-medium">{teacher.title}</p>

        {teacher.isPlaceholder && (
          <p className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-maroon-dark/75">
            Profile coming soon — details for this instructor are being finalised.
          </p>
        )}

        <div className="mt-5 space-y-4 text-base leading-relaxed text-maroon-dark/80">
          {teacher.bio.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {teacher.credentials.length > 0 && (
          <StaggerContainer className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
            {teacher.credentials.map((cred) => (
              <StaggerItem key={cred.label}>
                <div className="bg-white rounded-xl p-4 border border-gold/20 shadow-sm text-center">
                  <div className="text-xl md:text-2xl font-bold text-saffron font-[family-name:var(--font-display)]">
                    {cred.value}
                  </div>
                  <div className="text-xs text-maroon-dark/60 font-medium">
                    {cred.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default async function TeachersPage() {
  const videos = await getVideos();
  const teacherVideos = videos.filter((v) => v.category === "Teacher");

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-maroon-dark to-teal-dark py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/teacher-bg.svg')" }}
        />
        <div className="absolute inset-0 alpona-overlay opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              Our Teachers
            </h1>
            <p className="text-gold text-lg md:text-xl tracking-wide max-w-2xl mx-auto">
              Instruction rooted in the guru-shishya parampara, carried forward
              by the Maihar lineage.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Profiles */}
      <SectionContainer bg="parchment">
        <div className="max-w-5xl mx-auto space-y-16 lg:space-y-24">
          {TEACHERS.map((teacher, i) => (
            <FadeIn key={teacher.slug}>
              <TeacherProfileCard teacher={teacher} reversed={i % 2 === 1} />
            </FadeIn>
          ))}
        </div>
      </SectionContainer>

      {/* Lineage */}
      <SectionContainer bg="ivory" withDivider id="lineage">
        <FadeIn>
          <SectionHeader
            title="Lineage Gurus"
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

      {/* Teacher videos */}
      <SectionContainer bg="parchment" withDivider id="videos">
        <FadeIn>
          <SectionHeader
            title="Teacher Videos"
            subtitle="Performances and teaching moments from our instructors"
          />
        </FadeIn>
        <VideoGrid
          videos={teacherVideos}
          emptyLabel="Teacher videos coming soon."
        />
        <p className="mt-10 text-center text-sm text-maroon-dark/50">
          Looking for student performances?{" "}
          <Link href="/students#videos" className="text-saffron hover:underline">
            Visit the students page
          </Link>
          .
        </p>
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
    </>
  );
}
