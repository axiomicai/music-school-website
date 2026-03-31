import type { Metadata } from "next";
import { GalleryClient } from "./gallery-client";

export const metadata: Metadata = {
  title: "Photo Gallery",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
