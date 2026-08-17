// View types — the shapes consumed by public pages and admin UI.
// These are mapped from either Supabase rows or the demo-mode fallback data.

export type VideoCategory = "Teacher" | "Student";
export type VideoProvider = "youtube" | "vimeo";

/**
 * Where a photo surfaces on the public site. `Student` feeds the student
 * montage on /students, `Event` feeds the homepage hero carousel and
 * /calendar, `General` is unplaced and appears in neither.
 */
export type PhotoCategory = "Student" | "Event" | "General";

export interface PhotoView {
  id: string;
  /** Public URL to render with next/image (Supabase Storage public URL or demo asset). */
  publicUrl: string;
  /** Storage path within the `photos` bucket; empty for demo assets. */
  storagePath: string;
  altText: string;
  caption: string | null;
  category: PhotoCategory;
  sortOrder: number;
  createdAt: string;
}

export interface VideoView {
  id: string;
  title: string;
  url: string;
  provider: VideoProvider;
  videoId: string;
  thumbnailUrl: string;
  /** Provider embed URL for the <iframe>. */
  embedUrl: string;
  category: VideoCategory;
  createdAt: string;
}

export interface EventView {
  id: string;
  title: string;
  /** ISO timestamp. */
  startsAt: string;
  location: string;
  description: string | null;
  /** Computed: startsAt is in the past. */
  isPast: boolean;
}

export interface FeesView {
  hourlyRate: number;
  halfHourlyRate: number;
  policyText: string;
  updatedAt: string | null;
}

export interface InstrumentView {
  slug: string;
  name: string;
  tagline: string;
  /** Long-form copy; blank lines separate paragraphs. */
  description: string;
  history: string;
  image: string;
  sortOrder: number;
}
