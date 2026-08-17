"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { Lightbox } from "@/components/shared/lightbox";
import type { PhotoView } from "@/lib/types";

/**
 * Masonry photo montage with a lightbox. Headings are props so the same grid
 * serves the student montage and any future photo section.
 */
export function StudentMontage({
  photos,
  title = "Student Gallery",
  subtitle = "Our students at lessons, recitals, and concerts",
  emptyLabel = "Student photos coming soon.",
  id,
}: {
  photos: PhotoView[];
  title?: string;
  subtitle?: string;
  emptyLabel?: string;
  id?: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxData = photos.map((img) => ({
    id: img.id,
    src: img.publicUrl,
    caption: img.caption ?? img.altText,
  }));

  return (
    <>
      <SectionContainer bg="parchment" id={id}>
        <SectionHeader title={title} subtitle={subtitle} />

        {photos.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-maroon-dark/40">
            <ImageIcon className="mb-3 h-10 w-10" />
            <p>{emptyLabel}</p>
          </div>
        ) : (
          <StaggerContainer className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {photos.map((img, index) => (
              <StaggerItem key={img.id}>
                <div
                  className="break-inside-avoid rounded-xl overflow-hidden border border-gold/20 bg-white group cursor-pointer relative"
                  onClick={() => setLightboxIndex(index)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${img.altText}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightboxIndex(index);
                    }
                  }}
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={img.publicUrl}
                      alt={img.altText}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                    {img.caption && (
                      <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-white text-sm font-medium">{img.caption}</p>
                      </div>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </SectionContainer>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxData}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev !== null ? (prev - 1 + photos.length) % photos.length : 0
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev !== null ? (prev + 1) % photos.length : 0
            )
          }
        />
      )}
    </>
  );
}
