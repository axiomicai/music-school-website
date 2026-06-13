import type { Metadata } from "next";
import { VideosClient } from "./videos-client";
import { getVideos } from "@/lib/queries/videos";

export const metadata: Metadata = {
  title: "Video Gallery",
};

export const revalidate = 60;

export default async function VideosPage() {
  const videos = await getVideos();
  return <VideosClient videos={videos} />;
}
