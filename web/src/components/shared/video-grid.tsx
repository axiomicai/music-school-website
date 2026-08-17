"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Video as VideoIcon } from "lucide-react";
import {
  StaggerContainer,
  StaggerItem,
  ScaleOnHover,
} from "@/components/shared/motion-wrapper";
import type { VideoView } from "@/lib/types";

/**
 * Click-to-play video grid, extracted from the retired /videos page so that
 * /teachers and /students can each render their own set. The old page filtered
 * one combined list with chips; the split is now structural, so this component
 * takes an already-filtered list and shows no category badge.
 */
export function VideoGrid({
  videos,
  emptyLabel = "Videos coming soon.",
}: {
  videos: VideoView[];
  emptyLabel?: string;
}) {
  const [playingId, setPlayingId] = useState<string | null>(null);

  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-maroon-dark/40">
        <VideoIcon className="mb-3 h-10 w-10" />
        <p>{emptyLabel}</p>
      </div>
    );
  }

  return (
    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <StaggerItem key={video.id}>
          <ScaleOnHover>
            <div className="rounded-xl overflow-hidden border border-gold/20 bg-white">
              <div className="relative aspect-video bg-maroon-dark/5">
                {playingId === video.id ? (
                  <iframe
                    src={`${video.embedUrl}?autoplay=1`}
                    title={video.title}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    className="group absolute inset-0 h-full w-full"
                    aria-label={`Play ${video.title}`}
                  >
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-maroon-dark/20 transition-colors group-hover:bg-maroon-dark/30">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-saffron/90 shadow-lg transition-transform group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 text-white" fill="white" />
                      </span>
                    </span>
                  </button>
                )}
              </div>

              <div className="p-4">
                {/* h3: sits directly under the section's h2, so no level skip. */}
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-maroon line-clamp-2">
                  {video.title}
                </h3>
              </div>
            </div>
          </ScaleOnHover>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
