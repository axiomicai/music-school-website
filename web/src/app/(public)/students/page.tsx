import type { Metadata } from "next";
import { DEMO_STUDENTS, DEMO_TESTIMONIALS, COMMUNITY_STATS } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { StudentsClient } from "./students-client";

export const metadata: Metadata = {
  title: "Our Students",
};

export default function StudentsPage() {
  return (
    <StudentsClient
      students={DEMO_STUDENTS}
      testimonials={DEMO_TESTIMONIALS}
      stats={COMMUNITY_STATS}
    />
  );
}
