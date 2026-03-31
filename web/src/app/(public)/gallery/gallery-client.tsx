"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { Lightbox } from "@/components/shared/lightbox";
import { GALLERY_IMAGES } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Teaching", "Performance", "Instruments", "Events"] as const;

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const lightboxData = filteredImages.map((img) => ({
    id: img.id,
    src: img.src,
    caption: img.caption,
    isAiGenerated: img.isAiGenerated,
  }));

  return (
    <>
      <SectionContainer bg="parchment">
        <SectionHeader
          title="Photo Gallery"
          subtitle="Moments captured from lessons, concerts, and the world of Indian classical music"
        />

        {/* Filter Bar */}
        <FadeIn>
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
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

        {/* Masonry Grid */}
        <StaggerContainer className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {filteredImages.map((img, index) => (
            <StaggerItem key={img.id}>
              <div
                className="break-inside-avoid rounded-xl overflow-hidden border border-gold/20 bg-white group cursor-pointer relative"
                onClick={() => setLightboxIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`View ${img.caption}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setLightboxIndex(index);
                  }
                }}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={img.src}
                    alt={img.caption}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />

                  {/* AI Generated Badge */}
                  {img.isAiGenerated && (
                    <div className="absolute top-2 right-2 z-10">
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal/80 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
                        <Sparkles className="w-3 h-3" />
                        AI Generated
                      </span>
                    </div>
                  )}

                  {/* Caption Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white text-sm font-medium">{img.caption}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filteredImages.length === 0 && (
          <p className="text-center text-maroon-dark/60 py-12">
            No images found in this category.
          </p>
        )}
      </SectionContainer>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxData}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev !== null ? (prev - 1 + filteredImages.length) % filteredImages.length : 0
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev !== null ? (prev + 1) % filteredImages.length : 0
            )
          }
        />
      )}
    </>
  );
}
