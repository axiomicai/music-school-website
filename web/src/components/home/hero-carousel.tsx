"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CAROUSEL_SLIDES } from "@/lib/data/demo";

export interface CarouselSlide {
  id: string;
  src: string;
  alt: string;
}

const SLIDE_MS = 6000;

/**
 * Full-bleed crossfading background for the hero, with a slow Ken Burns drift.
 *
 * Decorative: the slides carry no information the surrounding copy doesn't, so
 * the whole thing is aria-hidden and alt text is empty.
 *
 * Slides are passed in (admin photos tagged `Event`) and fall back to the
 * illustrated scenes in /images/carousel — swapping in real photographs needs
 * no code change.
 */
export function HeroCarousel({
  slides = CAROUSEL_SLIDES,
}: {
  slides?: CarouselSlide[];
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  const reduce = reduceMotion === true;
  // A single slide (or reduced motion) needs no timer at all.
  const shouldCycle = !reduce && slides.length > 1;

  useEffect(() => {
    if (!shouldCycle) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      SLIDE_MS
    );
    return () => clearInterval(id);
  }, [shouldCycle, slides.length]);

  if (slides.length === 0) {
    return <div className="absolute inset-0 bg-gradient-to-br from-maroon-dark via-maroon to-teal-dark" />;
  }

  // Reduced motion pins us to the first slide. Note this deliberately does NOT
  // branch into a different JSX tree: useReducedMotion is false during SSR and
  // true on a reduce-preferring client, so returning different markup here
  // caused a hydration mismatch (React #418). Same DOM either way — only the
  // transition config and the cycling timer change.
  const activeIndex = reduce ? 0 : index;
  const slide = slides[activeIndex];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.0 }}
            animate={{ scale: reduce ? 1 : 1.09 }}
            transition={{
              duration: reduce ? 0 : SLIDE_MS / 1000 + 2,
              ease: "linear",
            }}
          >
            <Image
              src={slide.src}
              alt=""
              fill
              // Only the first frame is LCP-critical; the rest load as they come.
              priority={activeIndex === 0}
              sizes="100vw"
              unoptimized={slide.src.endsWith(".svg")}
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
