import type { Metadata } from "next";
import { GalleryClient } from "./gallery-client";
import { getPhotos } from "@/lib/queries/photos";

export const metadata: Metadata = {
  title: "Photo Gallery",
};

export const revalidate = 60;

export default async function GalleryPage() {
  const photos = await getPhotos();
  return <GalleryClient photos={photos} />;
}
