import { HeroSection } from "@/components/home/hero-section";
import { VisionStrip } from "@/components/home/vision-strip";
import { TeacherFeature } from "@/components/home/teacher-feature";
import { TestimonialsStrip } from "@/components/home/testimonials-strip";
import { SchedulePreview } from "@/components/home/schedule-preview";
import { YouTubePreview } from "@/components/home/youtube-preview";
import { EnrollmentCTA } from "@/components/home/enrollment-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VisionStrip />
      <TeacherFeature />
      <TestimonialsStrip />
      <SchedulePreview />
      <YouTubePreview />
      <EnrollmentCTA />
    </>
  );
}
