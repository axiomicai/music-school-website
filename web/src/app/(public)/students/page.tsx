import type { Metadata } from "next";
import Link from "next/link";
import { StudentMontage } from "./student-montage";
import { TestimonialsClient } from "./testimonials-client";
import { VideoGrid } from "@/components/shared/video-grid";
import {
  SectionContainer,
  SectionHeader,
} from "@/components/shared/section-container";
import { FadeIn } from "@/components/shared/motion-wrapper";
import { getPhotosByCategory } from "@/lib/queries/photos";
import { getVideos } from "@/lib/queries/videos";

export const metadata: Metadata = {
  title: "Students",
  description:
    "Photos and performances from the students of Path of Raga, plus what they say about learning here.",
};

export const revalidate = 60;

export default async function StudentsPage() {
  const [photos, videos] = await Promise.all([
    getPhotosByCategory("Student"),
    getVideos(),
  ]);
  const studentVideos = videos.filter((v) => v.category === "Student");

  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-teal-dark to-maroon-dark py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 alpona-overlay opacity-10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              Our Students
            </h1>
            <p className="text-gold text-lg md:text-xl tracking-wide max-w-2xl mx-auto">
              Beginners to advancing performers — the people carrying this
              tradition forward in the Bay Area.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Student pictures */}
      <StudentMontage photos={photos} id="pictures" />

      {/* Student videos */}
      <SectionContainer bg="ivory" withDivider id="videos">
        <FadeIn>
          <SectionHeader
            title="Student Videos"
            subtitle="Recitals and practice performances from our students"
          />
        </FadeIn>
        <VideoGrid
          videos={studentVideos}
          emptyLabel="Student videos coming soon."
        />
        <p className="mt-10 text-center text-sm text-maroon-dark/50">
          Looking for teacher performances?{" "}
          <Link href="/teachers#videos" className="text-saffron hover:underline">
            Visit the teachers page
          </Link>
          .
        </p>
      </SectionContainer>

      {/* Testimonials */}
      <div id="testimonials">
        <TestimonialsClient />
      </div>
    </>
  );
}
