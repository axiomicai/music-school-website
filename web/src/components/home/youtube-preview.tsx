import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { DEMO_VIDEOS } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";

export function YouTubePreview() {
  const featured = DEMO_VIDEOS.find((v) => v.featured);
  const secondary = DEMO_VIDEOS.find((v) => !v.featured);
  const videos = [featured, secondary].filter(Boolean);

  return (
    <SectionContainer bg="ivory" withDivider id="videos">
      <SectionHeader
        title="Watch & Listen"
        subtitle="Performances, lesson previews, and raga explorations"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {videos.map((video) =>
          video ? (
            <div
              key={video.id}
              className="group relative overflow-hidden rounded-xl shadow-md bg-maroon-dark"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Overlay with branding */}
                <div className="absolute inset-0 bg-maroon-dark/40 transition-opacity group-hover:bg-maroon-dark/30" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-saffron/90 text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="h-7 w-7 ml-1" aria-hidden="true" />
                  </div>
                </div>

                {/* Duration badge */}
                <span className="absolute bottom-3 right-3 rounded bg-maroon-dark/80 px-2 py-0.5 text-xs font-mono text-ivory">
                  {video.duration}
                </span>
              </div>

              {/* Info */}
              <div className="p-5">
                <span className="text-[10px] font-semibold uppercase tracking-widest text-gold">
                  {video.category}
                </span>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold text-ivory">
                  {video.title}
                </h3>
                <p className="mt-2 text-xs text-ivory/50">
                  {video.views} views
                </p>
              </div>
            </div>
          ) : null
        )}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/videos"
          className="inline-flex items-center justify-center rounded-md bg-saffron px-6 py-3 text-sm font-semibold text-white shadow transition-colors hover:bg-saffron-dark"
          aria-label="View all videos"
        >
          View All Videos
        </Link>
      </div>
    </SectionContainer>
  );
}
