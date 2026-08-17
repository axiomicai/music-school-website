import type { Metadata } from "next";
import Link from "next/link";
import { StudentMontage } from "./student-montage";
import { TestimonialsClient } from "./testimonials-client";
import { VideoGrid } from "@/components/shared/video-grid";
import { PageBanner } from "@/components/shared/page-banner";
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
      <PageBanner
        image="students"
        eyebrow="The community"
        title="Our students"
        subtitle="Beginners to advancing performers — the people carrying this tradition forward in the Bay Area."
      />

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
