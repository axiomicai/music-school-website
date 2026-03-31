"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SCHOOL } from "@/lib/data/demo";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/images/hero-bg.svg')" }}
      />

      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 bg-maroon-dark/70" />

      {/* Jali lattice overlay */}
      <div className="absolute inset-0 jali-overlay opacity-15" />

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
      <div className="relative z-10 text-center px-4 sm:px-6">
        <motion.h1
          className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl md:text-[72px] font-bold text-saffron tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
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
            href="/enroll"
            className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            aria-label="Begin your journey - enroll now"
          >
            Begin Your Journey
          </Link>
          <Link
            href="/videos"
            className="inline-flex items-center justify-center rounded-md border-2 border-gold px-8 py-3 text-base font-semibold text-gold transition-colors hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Watch and listen to performances"
          >
            Watch &amp; Listen
          </Link>
          <Link
            href="/concerts"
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
