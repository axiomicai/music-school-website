"use client";

import { useState } from "react";
import { Calendar, MapPin, Clock } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import type { EventView } from "@/lib/types";
import { cn } from "@/lib/utils";

type FilterType = "upcoming" | "past";

function isLink(location: string) {
  return /^https?:\/\//i.test(location);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function daysUntil(iso: string): string {
  const diff = Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (diff <= 0) return "Today";
  if (diff === 1) return "Tomorrow";
  return `In ${diff} days`;
}

export function EventsClient({
  upcoming,
  past,
}: {
  upcoming: EventView[];
  past: EventView[];
}) {
  const [filter, setFilter] = useState<FilterType>("upcoming");
  const nextEvent = upcoming[0];
  const list = filter === "upcoming" ? upcoming : past;

  return (
    <>
      {/* Page header — always rendered, so the page keeps its h1 even when
          there is nothing upcoming. */}
      {!nextEvent && (
        <section className="relative bg-gradient-to-br from-maroon-dark to-teal-dark py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 alpona-overlay opacity-15" />
          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-ivory mb-3">
                Calendar
              </h1>
              <p className="text-gold text-lg tracking-wide">
                Recitals, concerts, and community gatherings.
              </p>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Hero — Next Event */}
      {nextEvent && (
        <section className="relative bg-gradient-to-br from-maroon-dark to-teal-dark py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0 alpona-overlay opacity-15" />
          <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold text-ivory mb-6">
                Calendar
              </h1>
              <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-3">
                Next Event
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-ivory mb-6">
                {nextEvent.title}
              </h2>
              <div className="flex flex-wrap gap-4 md:gap-6 text-ivory/80 text-sm md:text-base mb-8">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-saffron" />
                  {formatDate(nextEvent.startsAt)}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-saffron" />
                  {formatTime(nextEvent.startsAt)}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-saffron" />
                  {isLink(nextEvent.location) ? "Online" : nextEvent.location}
                </span>
              </div>
              {nextEvent.description && (
                <p className="text-ivory/70 max-w-2xl text-base md:text-lg leading-relaxed">
                  {nextEvent.description}
                </p>
              )}
            </FadeIn>
          </div>
        </section>
      )}

      <SectionContainer>
        <SectionHeader
          title="Events"
          subtitle="Recitals, concerts, and community gatherings throughout the year"
        />

        {/* Filter */}
        <div className="flex justify-center gap-2 mb-10">
          {([
            { key: "upcoming" as FilterType, label: `Upcoming (${upcoming.length})` },
            { key: "past" as FilterType, label: `Past (${past.length})` },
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

        {list.length === 0 ? (
          <p className="text-center text-maroon-dark/50 py-12">
            {filter === "upcoming"
              ? "No upcoming events right now — check back soon."
              : "No past events to show."}
          </p>
        ) : (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {list.map((event) => (
              <StaggerItem key={event.id}>
                <div
                  className={cn(
                    "rounded-xl border bg-white p-6 shadow-sm hover:shadow-md transition-shadow h-full",
                    event.isPast ? "border-gold/15 opacity-80" : "border-saffron/30"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full",
                        event.isPast
                          ? "bg-maroon-dark/5 text-maroon-dark/50"
                          : "bg-saffron/10 text-saffron"
                      )}
                    >
                      {event.isPast ? "Past Event" : "Upcoming"}
                    </span>
                    {!event.isPast && (
                      <span className="text-xs text-maroon-dark/40">
                        {daysUntil(event.startsAt)}
                      </span>
                    )}
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon mb-3">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-maroon-dark/70">
                      <Calendar className="h-3.5 w-3.5 text-saffron/70 flex-shrink-0" />
                      {formatDate(event.startsAt)} at {formatTime(event.startsAt)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-maroon-dark/70">
                      <MapPin className="h-3.5 w-3.5 text-saffron/70 flex-shrink-0" />
                      {isLink(event.location) ? (
                        <a
                          href={event.location}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-saffron hover:underline"
                        >
                          Join online
                        </a>
                      ) : (
                        event.location
                      )}
                    </div>
                  </div>

                  {event.description && (
                    <p className="text-sm text-maroon-dark/60 leading-relaxed">
                      {event.description}
                    </p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}
      </SectionContainer>
    </>
  );
}
