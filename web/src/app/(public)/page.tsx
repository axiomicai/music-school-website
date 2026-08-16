import { HeroSection } from "@/components/home/hero-section";
import { MissionStatement } from "@/components/home/mission-statement";
import { VisionStrip } from "@/components/home/vision-strip";
import { TeacherFeature } from "@/components/home/teacher-feature";
import { TestimonialsStrip } from "@/components/home/testimonials-strip";
import { SchedulePreview } from "@/components/home/schedule-preview";
import { YouTubePreview } from "@/components/home/youtube-preview";
import { EnrollmentCTA } from "@/components/home/enrollment-cta";
import { getPhotosByCategory } from "@/lib/queries/photos";
import { CAROUSEL_SLIDES } from "@/lib/data/demo";

export const revalidate = 60;

export default async function HomePage() {
  // Admin-uploaded event photos drive the hero; fall back to the illustrated
  // scenes when none have been tagged `Event` yet.
  const eventPhotos = await getPhotosByCategory("Event");
  const slides = eventPhotos.length
    ? eventPhotos.map((p) => ({
        id: p.id,
        src: p.publicUrl,
        alt: p.altText,
      }))
    : CAROUSEL_SLIDES;

  return (
    <>
      <HeroSection slides={slides} />
      <MissionStatement />
      <VisionStrip />
      <TeacherFeature />
      <TestimonialsStrip />
      <SchedulePreview />
      <YouTubePreview />
      <EnrollmentCTA />
    </>
  );
}
