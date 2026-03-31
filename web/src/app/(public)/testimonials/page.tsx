import type { Metadata } from "next";
import { TestimonialsClient } from "./testimonials-client";

export const metadata: Metadata = {
  title: "Testimonials",
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
