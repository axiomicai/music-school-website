import type { Metadata } from "next";
import { VideosClient } from "./videos-client";

export const metadata: Metadata = {
  title: "Video Gallery",
};

export default function VideosPage() {
  return <VideosClient />;
}
