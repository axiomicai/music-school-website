"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SCHOOL } from "@/lib/data/demo";
import { HeroCarousel, type CarouselSlide } from "./hero-carousel";

export function HeroSection({ slides }: { slides?: CarouselSlide[] }) {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Animated carousel of event and student-performance imagery */}
      <HeroCarousel slides={slides} />

      {/* Scrim, two layers. The copy is left-aligned, so the weight sits on the
          left and the photograph stays legible on the right — rather than an
          even wash that buries the whole image (the first attempt did exactly
          that at 80/60/85). */}
      <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/90 via-maroon-dark/55 to-maroon-dark/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/50 via-transparent to-maroon-dark/70" />

      {/* Alpona lattice overlay (full bleed) — lightened alongside the scrim so
          the lattice reads as texture over a photo rather than a grey film. */}
      <div className="absolute inset-0 alpona-overlay opacity-[0.07]" />

      {/* Tanpura string lines */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none overflow-hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            style={{ bottom: `${12 + i * 16}px` }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scaleY: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content — left-aligned editorial block rather than a centred stack.
          The emblem sits inline with the wordmark so the logo still leads. */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <Image
                src="/images/logo-mark-light.png"
                alt="Path of Raga emblem"
                width={320}
                height={244}
                priority
                className="mb-8 w-40 sm:w-48 md:w-56 object-contain drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
              />
            </motion.div>

            <motion.p
              className="eyebrow text-gold mb-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            >
              Hindustani classical · est. in Fremont
            </motion.p>

            <motion.h1
              className="font-[family-name:var(--font-display)] text-[3.25rem] leading-[0.98] sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold text-ivory"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: "easeOut" }}
            >
              The unbroken
              <br />
              line of <span className="text-saffron-light italic">raga</span>.
            </motion.h1>

            <motion.p
              className="mt-7 measure text-lg sm:text-xl leading-relaxed text-ivory/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: "easeOut" }}
            >
              {SCHOOL.name} teaches sitar and sarod in the guru-shishya
              parampara — one student, one teacher, listening before playing.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            >
              <Link
                href="/contact"
                className="press inline-flex items-center justify-center rounded-sm bg-clay px-8 py-3.5 text-[15px] font-semibold text-ivory hover:bg-clay-dark"
                aria-label="Begin your journey - enquire about lessons"
              >
                Begin your journey
              </Link>
              <Link
                href="/teachers#videos"
                className="press inline-flex items-center justify-center rounded-sm border border-gold/60 px-8 py-3.5 text-[15px] font-semibold text-gold hover:bg-gold/10 hover:border-gold"
                aria-label="Watch and listen to performances"
              >
                Watch &amp; listen
              </Link>
              {/* Third action demoted to a text link — three equal buttons made
                  the hero read as a button rack with no clear primary. */}
              <Link
                href="/calendar"
                className="press inline-flex items-center gap-1.5 px-2 py-3.5 text-[15px] font-medium text-ivory/70 hover:text-ivory underline underline-offset-4 decoration-ivory/25 hover:decoration-ivory/60"
                aria-label="View upcoming concerts"
              >
                Upcoming concerts
                <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
