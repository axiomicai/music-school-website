import type { VideoProvider } from "./types";

export interface ParsedVideo {
  provider: VideoProvider;
  videoId: string;
  thumbnailUrl: string;
  embedUrl: string;
}

const YOUTUBE_PATTERNS = [
  /(?:youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/,
  /(?:youtu\.be\/)([\w-]{11})/,
  /(?:youtube\.com\/embed\/)([\w-]{11})/,
  /(?:youtube\.com\/shorts\/)([\w-]{11})/,
  /(?:youtube\.com\/live\/)([\w-]{11})/,
];

const VIMEO_PATTERN = /vimeo\.com\/(?:video\/)?(\d+)/;

/**
 * Parse a YouTube or Vimeo URL into provider + id + thumbnail + embed URL.
 * Returns null if the URL is not a recognized YouTube/Vimeo link.
 *
 * For Vimeo, the thumbnail is left blank here (no key-less reliable pattern);
 * callers should enrich it via `fetchVimeoThumbnail` server-side.
 */
export function parseVideoUrl(raw: string): ParsedVideo | null {
  const url = raw.trim();
  if (!url) return null;

  for (const pattern of YOUTUBE_PATTERNS) {
    const match = url.match(pattern);
    if (match) {
      const videoId = match[1];
      return {
        provider: "youtube",
        videoId,
        thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        embedUrl: `https://www.youtube.com/embed/${videoId}`,
      };
    }
  }

  const vimeoMatch = url.match(VIMEO_PATTERN);
  if (vimeoMatch) {
    const videoId = vimeoMatch[1];
    return {
      provider: "vimeo",
      videoId,
      thumbnailUrl: "",
      embedUrl: `https://player.vimeo.com/video/${videoId}`,
    };
  }

  return null;
}

/**
 * Fetch a Vimeo thumbnail via the key-less oEmbed endpoint.
 * Falls back to an empty string on failure (caller supplies a placeholder).
 */
export async function fetchVimeoThumbnail(originalUrl: string): Promise<string> {
  try {
    const res = await fetch(
      `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(originalUrl)}`,
      { signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return "";
    const data = (await res.json()) as { thumbnail_url?: string };
    return data.thumbnail_url ?? "";
  } catch {
    return "";
  }
}
