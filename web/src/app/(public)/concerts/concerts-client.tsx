"use client";

import { useState } from "react";
import { Calendar, MapPin, Clock, Music, Ticket, Users } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { DEMO_CONCERTS } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

type FilterType = "all" | "upcoming" | "past";

export function ConcertsClient() {
  const [filter, setFilter] = useState<FilterType>("upcoming");

  const filtered = DEMO_CONCERTS.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const upcoming = DEMO_CONCERTS.filter((c) => c.status === "upcoming");
  const nextConcert = upcoming[0];

  return (
    <>
      {/* Hero - Next Concert Highlight */}
      {nextConcert && (
        <section className="relative bg-gradient-to-br from-maroon-dark to-teal-dark py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 jali-overlay opacity-10" />
          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Next Performance</p>
              <h1 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-ivory mb-6">
                {nextConcert.title}
              </h1>
              <div className="flex flex-wrap gap-4 md:gap-6 text-ivory/80 text-sm md:text-base mb-8">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-saffron" />
                  {formatDate(nextConcert.date)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-saffron" />
                  {nextConcert.time}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-saffron" />
                  {nextConcert.venue}
                </span>
                <span className="flex items-center gap-2">
                  <Music className="h-4 w-4 text-saffron" />
                  {nextConcert.instrument}
                </span>
              </div>
              <p className="text-ivory/70 max-w-2xl text-base md:text-lg leading-relaxed mb-8">
                {nextConcert.description}
              </p>
              <div className="flex items-center gap-4">
                <span className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold",
                  nextConcert.isFree
                    ? "bg-teal text-ivory"
                    : "bg-saffron text-white"
                )}>
                  <Ticket className="h-4 w-4" />
                  {nextConcert.isFree ? "Free Entry" : `$${nextConcert.ticketPrice} Admission`}
                </span>
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* All Concerts */}
      <SectionContainer>
        <SectionHeader
          title="Concerts & Performances"
          subtitle="Live performances by Guruji and Kalpanik students across the Bay Area"
        />

        {/* Filter */}
        <div className="flex justify-center gap-2 mb-10">
          {([
            { key: "upcoming" as FilterType, label: "Upcoming" },
            { key: "past" as FilterType, label: "Past" },
            { key: "all" as FilterType, label: "All" },
          ]).map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                filter === f.key
                  ? "bg-saffron text-white"
                  : "bg-ivory-dark text-maroon-dark/70 hover:bg-saffron/10"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Concert Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filtered.map((concert) => (
            <StaggerItem key={concert.id}>
              <div className={cn(
                "rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow",
                concert.status === "upcoming" ? "border-saffron/30" : "border-gold/15"
              )}>
                {/* Status + Instrument badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={cn(
                    "text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full",
                    concert.status === "upcoming"
                      ? "bg-saffron/10 text-saffron"
                      : "bg-maroon-dark/5 text-maroon-dark/50"
                  )}>
                    {concert.status === "upcoming" ? "Upcoming" : "Past Event"}
                  </span>
                  <span className={cn(
                    "text-xs font-medium px-2.5 py-1 rounded-full",
                    concert.instrument === "Sitar"
                      ? "bg-saffron/10 text-saffron"
                      : concert.instrument === "Sarod"
                        ? "bg-teal/10 text-teal"
                        : "bg-gold/10 text-gold-dark"
                  )}>
                    {concert.instrument}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon mb-3">
                  {concert.title}
                </h3>

                {/* Details */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-maroon-dark/70">
                    <Calendar className="h-3.5 w-3.5 text-saffron/70 flex-shrink-0" />
                    {formatDate(concert.date)} at {concert.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-maroon-dark/70">
                    <MapPin className="h-3.5 w-3.5 text-saffron/70 flex-shrink-0" />
                    {concert.venue}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-maroon-dark/70">
                    <Users className="h-3.5 w-3.5 text-saffron/70 flex-shrink-0" />
                    {concert.performer}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-maroon-dark/60 leading-relaxed mb-4">
                  {concert.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between pt-3 border-t border-gold/10">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 text-sm font-semibold",
                    concert.isFree ? "text-teal" : "text-saffron"
                  )}>
                    <Ticket className="h-3.5 w-3.5" />
                    {concert.isFree ? "Free Entry" : `$${concert.ticketPrice}`}
                  </span>
                  {concert.status === "upcoming" && (
                    <span className="text-xs text-maroon-dark/40">
                      {daysUntil(concert.date)}
                    </span>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <p className="text-center text-maroon-dark/50 py-12">
            No concerts found for this filter.
          </p>
        )}
      </SectionContainer>

      {/* CTA */}
      <div className="tanpura-divider" />
      <SectionContainer bg="parchment">
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-maroon mb-4">
            Want to perform with us?
          </h2>
          <p className="text-maroon-dark/70 mb-6 max-w-lg mx-auto">
            Kalpanik students get opportunities to perform at recitals, community events, and concerts throughout the Bay Area.
          </p>
          <a
            href="/enroll"
            className="inline-flex items-center justify-center rounded-lg bg-saffron px-6 py-3 text-sm font-semibold text-white hover:bg-saffron-dark transition-colors"
          >
            Begin Your Journey
          </a>
        </div>
      </SectionContainer>
    </>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function daysUntil(dateStr: string): string {
  const now = new Date();
  const target = new Date(dateStr + "T00:00:00");
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff <= 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return `In ${diff} days`;
}
