"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Eye, Calendar } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem, ScaleOnHover } from "@/components/shared/motion-wrapper";
import { DEMO_VIDEOS } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Performance", "Lesson Preview", "Concert", "Interview", "Raga"] as const;

export function VideosClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const featuredVideo = DEMO_VIDEOS.find((v) => v.featured) ?? DEMO_VIDEOS[0];
  const filteredVideos =
    activeCategory === "All"
      ? DEMO_VIDEOS
      : DEMO_VIDEOS.filter((v) => v.category === activeCategory);

  return (
    <>
      {/* Featured Video */}
      <SectionContainer bg="parchment">
        <SectionHeader
          title="Video Gallery"
          subtitle="Performances, lessons, and concert highlights from Kalpanik"
        />

        <FadeIn>
          <div className="relative mx-auto max-w-4xl aspect-video rounded-2xl overflow-hidden bg-maroon-dark/10 group cursor-pointer">
            <Image
              src={featuredVideo.thumbnail}
              alt={featuredVideo.title}
              fill
              className="object-cover"
              priority
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-maroon-dark/30 group-hover:bg-maroon-dark/40 transition-colors">
              <div className="w-20 h-20 rounded-full bg-saffron/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl">
                <Play className="w-8 h-8 text-white ml-1" fill="white" />
              </div>
            </div>
            {/* Duration Badge */}
            <div className="absolute bottom-4 right-4 rounded-md bg-maroon-dark/80 px-2.5 py-1 text-sm text-white font-medium">
              {featuredVideo.duration}
            </div>
            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-maroon-dark/80 to-transparent px-6 py-6 pt-16">
              <span className="inline-block rounded-full bg-saffron/90 px-3 py-0.5 text-xs font-semibold text-white mb-2">
                Featured
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-white">
                {featuredVideo.title}
              </h3>
            </div>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Filter + Grid */}
      <SectionContainer bg="ivory" withDivider>
        {/* Filter Bar */}
        <FadeIn>
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map((cat) => (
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

        {/* Video Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <StaggerItem key={video.id}>
              <ScaleOnHover>
                <div className="rounded-xl overflow-hidden border border-gold/20 bg-white group cursor-pointer">
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-maroon-dark/5">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover"
                    />
                    {/* Play overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-maroon-dark/20">
                      <div className="w-12 h-12 rounded-full bg-saffron/90 flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                      </div>
                    </div>
                    {/* Duration */}
                    <div className="absolute bottom-2 right-2 rounded-md bg-maroon-dark/80 px-2 py-0.5 text-xs text-white font-medium">
                      {video.duration}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-4">
                    <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-maroon line-clamp-2">
                      {video.title}
                    </h4>
                    <div className="mt-2 flex items-center gap-4 text-xs text-maroon-dark/60">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {video.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(video.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <span className="mt-2 inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold-dark">
                      {video.category}
                    </span>
                  </div>
                </div>
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Load More placeholder */}
        {filteredVideos.length > 0 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              className="rounded-full border border-gold/30 px-8 py-2.5 text-sm font-medium text-maroon-dark hover:border-saffron/40 transition-colors focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2"
              onClick={() => {}}
            >
              Load More
            </button>
          </div>
        )}

        {filteredVideos.length === 0 && (
          <p className="text-center text-maroon-dark/60 py-12">
            No videos found in this category. Check back soon!
          </p>
        )}
      </SectionContainer>
    </>
  );
}
