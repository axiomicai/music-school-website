"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Video as VideoIcon } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem, ScaleOnHover } from "@/components/shared/motion-wrapper";
import type { VideoView, VideoCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

type Filter = "All" | VideoCategory;
const FILTERS: Filter[] = ["All", "Teacher", "Student"];

export function VideosClient({ videos }: { videos: VideoView[] }) {
  const [activeCategory, setActiveCategory] = useState<Filter>("All");
  const [playingId, setPlayingId] = useState<string | null>(null);

  const filtered =
    activeCategory === "All"
      ? videos
      : videos.filter((v) => v.category === activeCategory);

  return (
    <SectionContainer bg="parchment">
      <SectionHeader
        title="Video Gallery"
        subtitle="Performances and lessons from our teacher and students"
      />

      {/* Filter Bar */}
      <FadeIn>
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2",
                activeCategory === cat
                  ? "bg-saffron text-white"
                  : "bg-white border border-gold/30 text-maroon-dark hover:border-saffron/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </FadeIn>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-maroon-dark/40">
          <VideoIcon className="mb-3 h-10 w-10" />
          <p>Videos coming soon.</p>
        </div>
      ) : (
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((video) => (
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
                    <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-maroon line-clamp-2">
                      {video.title}
                    </h4>
                    <span className="mt-2 inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold-dark">
                      {video.category}
                    </span>
                  </div>
                </div>
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
    </SectionContainer>
  );
}
