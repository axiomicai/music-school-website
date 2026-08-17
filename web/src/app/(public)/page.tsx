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
  // The hero shows events AND the student montage, so it draws from both
  // categories: `Event` photos appear here and on /calendar, `Student` photos
  // here and in the /students grid. Falls back to the bundled slides when an
  // admin has tagged nothing yet.
  const [eventPhotos, studentPhotos] = await Promise.all([
    getPhotosByCategory("Event"),
    getPhotosByCategory("Student"),
  ]);
  const heroPhotos = [...eventPhotos, ...studentPhotos];
  const slides = heroPhotos.length
    ? heroPhotos.map((p) => ({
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
