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

      {/* Scrim — keeps the saffron wordmark legible over any photograph.
          Without this, contrast depends entirely on whatever the admin uploads. */}
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-dark/80 via-maroon-dark/60 to-maroon-dark/85" />

      {/* Alpona lattice overlay (full bleed) */}
      <div className="absolute inset-0 alpona-overlay opacity-[0.12]" />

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

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        {/* Logo mark — distinct, above the wordmark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <Image
            src="/images/logo-mark-light.png"
            alt="Path of Raga emblem"
            width={320}
            height={244}
            priority
            className="mb-6 w-56 sm:w-64 md:w-72 object-contain drop-shadow-[0_4px_24px_rgba(0,0,0,0.35)]"
          />
        </motion.div>

        <motion.h1
          className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-[72px] font-bold text-saffron tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {SCHOOL.name}
        </motion.h1>

        <motion.p
          className="mt-4 font-[family-name:var(--font-body)] text-lg sm:text-xl text-gold tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          {SCHOOL.tagline}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            aria-label="Begin your journey - enroll now"
          >
            Begin Your Journey
          </Link>
          <Link
            href="/teachers#videos"
            className="inline-flex items-center justify-center rounded-md border-2 border-gold px-8 py-3 text-base font-semibold text-gold transition-colors hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Watch and listen to performances"
          >
            Watch &amp; Listen
          </Link>
          <Link
            href="/calendar"
            className="inline-flex items-center justify-center rounded-md border-2 border-ivory/30 px-8 py-3 text-base font-semibold text-ivory/90 transition-colors hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
            aria-label="View upcoming concerts"
          >
            Upcoming Concerts
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
