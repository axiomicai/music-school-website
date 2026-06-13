import { createAnonServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { VideoView, VideoProvider } from "@/lib/types";
import { demoVideos } from "./demo-adapters";

interface VideoRow {
  id: string;
  title: string;
  url: string;
  provider: VideoProvider;
  video_id: string;
  thumbnail_url: string;
  category: "Teacher" | "Student";
  created_at: string;
}

export function embedUrlFor(provider: VideoProvider, videoId: string): string {
  return provider === "vimeo"
    ? `https://player.vimeo.com/video/${videoId}`
    : `https://www.youtube.com/embed/${videoId}`;
}

export async function getVideos(): Promise<VideoView[]> {
  if (!isSupabaseConfigured()) return demoVideos();

  const supabase = await createAnonServerClient();
  const { data, error } = await supabase
    .from("videos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return (data as VideoRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    url: row.url,
    provider: row.provider,
    videoId: row.video_id,
    thumbnailUrl: row.thumbnail_url,
    embedUrl: embedUrlFor(row.provider, row.video_id),
    category: row.category,
    createdAt: row.created_at,
  }));
}
