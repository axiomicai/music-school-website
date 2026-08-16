import {
  GALLERY_IMAGES,
  DEMO_VIDEOS,
  DEMO_CONCERTS,
} from "@/lib/data/demo";
import type {
  PhotoView,
  VideoView,
  EventView,
  FeesView,
  VideoCategory,
} from "@/lib/types";

// Maps the existing static demo data onto the new view types so that, with no
// Supabase configured, every public page renders identically in "demo mode".

const DEMO_EPOCH = "2024-01-01T00:00:00.000Z";

export function demoPhotos(): PhotoView[] {
  return GALLERY_IMAGES.map((g, i) => ({
    id: g.id,
    publicUrl: g.src,
    storagePath: "",
    altText: g.caption,
    caption: g.caption,
    category: g.photoCategory,
    sortOrder: i,
    createdAt: DEMO_EPOCH,
  }));
}

export function demoVideos(): VideoView[] {
  return DEMO_VIDEOS.map((v, i) => {
    const category: VideoCategory = i % 2 === 0 ? "Teacher" : "Student";
    return {
      id: v.id,
      title: v.title,
      url: "https://youtube.com/@pathofraga",
      provider: "youtube" as const,
      videoId: "",
      thumbnailUrl: v.thumbnail,
      embedUrl: "https://www.youtube.com/embed/",
      category,
      createdAt: v.date,
    };
  });
}

function concertToIso(date: string, time: string): string {
  // date "2026-04-18", time "7:00 PM" -> ISO local-ish string
  const m = time.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!m) return `${date}T12:00:00`;
  let hour = parseInt(m[1], 10);
  const min = m[2];
  const mer = m[3].toUpperCase();
  if (mer === "PM" && hour !== 12) hour += 12;
  if (mer === "AM" && hour === 12) hour = 0;
  return `${date}T${String(hour).padStart(2, "0")}:${min}:00`;
}

export function demoEvents(): EventView[] {
  const now = Date.now();
  return DEMO_CONCERTS.map((c) => {
    const startsAt = concertToIso(c.date, c.time);
    return {
      id: c.id,
      title: c.title,
      startsAt,
      location: c.address ? `${c.venue}, ${c.address}` : c.venue,
      description: c.description,
      isPast: new Date(startsAt).getTime() < now,
    };
  });
}

export function demoFees(): FeesView {
  return {
    hourlyRate: 80,
    halfHourlyRate: 45,
    policyText:
      "We believe cost should never be a barrier to learning. For dedicated students facing financial hardship, we offer work-trade arrangements — exchange help around the studio for lessons. Reach out and let's find a path that works.",
    updatedAt: null,
  };
}
