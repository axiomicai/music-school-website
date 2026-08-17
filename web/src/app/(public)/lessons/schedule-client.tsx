"use client";

import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, List, Clock, Users, MapPin, Monitor } from "lucide-react";
import { DEMO_CLASS_SLOTS } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/motion-wrapper";
import { cn } from "@/lib/utils";

type ViewMode = "grid" | "list";

const DAYS_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function getSlotBgClass(instrument: string) {
  return instrument === "Sitar" ? "bg-saffron/10" : "bg-teal/10";
}

function getSlotBorderClass(format: string) {
  return format === "Online" ? "border-maroon" : "border-gold";
}

function getInstrumentBadgeClass(instrument: string) {
  return instrument === "Sitar" ? "bg-saffron text-white" : "bg-teal text-white";
}

function AvailabilityIndicator({ enrolled, max }: { enrolled: number; max: number }) {
  const available = max - enrolled;
  const isFull = available <= 0;
  return (
    <div className="flex items-center gap-1.5">
      <div
        className={cn(
          "w-2 h-2 rounded-full",
          isFull ? "bg-red-500" : available <= 1 ? "bg-yellow-500" : "bg-green-500"
        )}
      />
      <span
        className={cn(
          "text-xs font-medium",
          isFull ? "text-red-600" : "text-maroon-dark/60"
        )}
      >
        {isFull ? "Full" : `${enrolled}/${max} enrolled`}
      </span>
    </div>
  );
}

function SlotCard({
  slot,
  compact = false,
}: {
  slot: (typeof DEMO_CLASS_SLOTS)[0];
  compact?: boolean;
}) {
  const available = slot.maxStudents - slot.enrolled;
  const isFull = available <= 0;

  return (
    <div
      className={cn(
        "rounded-xl border-2 p-4 transition-shadow hover:shadow-md",
        getSlotBgClass(slot.instrument),
        getSlotBorderClass(slot.format),
        compact && "p-3"
      )}
    >
      <div className={cn("flex items-start justify-between gap-2", compact && "flex-col")}>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold",
                getInstrumentBadgeClass(slot.instrument)
              )}
            >
              {slot.instrument}
            </span>
            <span className="text-xs font-medium text-maroon-dark/70">{slot.level}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-maroon-dark/60">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {slot.duration} min
            </span>
            <span className="inline-flex items-center gap-1">
              {slot.format === "Online" ? (
                <Monitor className="h-3.5 w-3.5" />
              ) : (
                <MapPin className="h-3.5 w-3.5" />
              )}
              {slot.format}
            </span>
          </div>
          <AvailabilityIndicator enrolled={slot.enrolled} max={slot.maxStudents} />
        </div>
        <Link
          href={`/contact?slot=${slot.id}`}
          className={cn(
            "inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors shrink-0",
            isFull
              ? "bg-maroon-dark/10 text-maroon-dark/40 pointer-events-none"
              : "bg-saffron text-white hover:bg-saffron-dark"
          )}
          aria-disabled={isFull}
          tabIndex={isFull ? -1 : undefined}
        >
          {isFull ? "Full" : "Book"}
        </Link>
      </div>
    </div>
  );
}

export function ScheduleClient() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  // Group slots by day
  const slotsByDay = DAYS_ORDER.map((day) => ({
    day,
    slots: DEMO_CLASS_SLOTS.filter((s) => s.day === day),
  }));

  return (
    <>
      {/* Header */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <div className="text-center">
            {/* h2, not h1: this is now a section of /lessons, which owns the h1. */}
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl lg:text-5xl font-bold text-saffron mb-4">
              Class Schedule
            </h2>
            <p className="text-lg text-ivory/80 max-w-2xl mx-auto">
              Weekly lessons in Sitar and Sarod, both in-person in Fremont and online.
              Find the slot that fits your journey.
            </p>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Legend + Toggle */}
      <SectionContainer bg="ivory" withDivider>
        <FadeIn>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-xs font-medium text-maroon-dark/70">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-3 rounded bg-saffron/20 border border-saffron/30" />
                Sitar
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-3 rounded bg-teal/20 border border-teal/30" />
                Sarod
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-3 rounded border-2 border-gold" />
                In-Person
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-3 rounded border-2 border-maroon" />
                Online
              </span>
            </div>
            {/* View Toggle */}
            <div className="flex items-center gap-1 bg-ivory-dark/60 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  viewMode === "grid"
                    ? "bg-white text-maroon shadow-sm"
                    : "text-maroon-dark/60 hover:text-maroon"
                )}
                aria-pressed={viewMode === "grid"}
              >
                <LayoutGrid className="h-4 w-4" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  viewMode === "list"
                    ? "bg-white text-maroon shadow-sm"
                    : "text-maroon-dark/60 hover:text-maroon"
                )}
                aria-pressed={viewMode === "list"}
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Grid View */}
        {viewMode === "grid" ? (
          <div className="overflow-x-auto -mx-4 sm:mx-0 pb-4">
            <div className="min-w-[900px] sm:min-w-0 px-4 sm:px-0">
              <StaggerContainer className="grid grid-cols-7 gap-3">
                {slotsByDay.map(({ day, slots }) => (
                  <StaggerItem key={day}>
                    <div className="space-y-3">
                      <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-maroon text-center pb-2 border-b border-gold/20">
                        {day.slice(0, 3)}
                      </h3>
                      {slots.length === 0 ? (
                        <div className="py-8 text-center text-xs text-maroon-dark/30">
                          &mdash;
                        </div>
                      ) : (
                        slots.map((slot) => (
                          <div key={slot.id}>
                            <p className="text-xs font-semibold text-maroon-dark/70 mb-1 text-center">
                              {slot.time}
                            </p>
                            <SlotCard slot={slot} compact />
                          </div>
                        ))
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        ) : (
          /* List View */
          <StaggerContainer className="space-y-4">
            {DAYS_ORDER.map((day) => {
              const daySlots = DEMO_CLASS_SLOTS.filter((s) => s.day === day);
              if (daySlots.length === 0) return null;
              return (
                <StaggerItem key={day}>
                  <div className="rounded-2xl bg-white border border-gold/15 overflow-hidden">
                    <div className="px-5 py-3 bg-maroon/5 border-b border-gold/10">
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-maroon">
                        {day}
                      </h3>
                    </div>
                    <div className="divide-y divide-gold/10">
                      {daySlots.map((slot) => {
                        const available = slot.maxStudents - slot.enrolled;
                        const isFull = available <= 0;
                        return (
                          <div
                            key={slot.id}
                            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-4"
                          >
                            <div className="flex items-center gap-4 flex-wrap">
                              <span className="text-sm font-semibold text-maroon-dark min-w-[70px]">
                                {slot.time}
                              </span>
                              <span
                                className={cn(
                                  "inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold",
                                  getInstrumentBadgeClass(slot.instrument)
                                )}
                              >
                                {slot.instrument}
                              </span>
                              <span className="text-sm text-maroon-dark/70">
                                {slot.level}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-maroon-dark/50">
                                <Clock className="h-3.5 w-3.5" />
                                {slot.duration} min
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-maroon-dark/50">
                                {slot.format === "Online" ? (
                                  <Monitor className="h-3.5 w-3.5" />
                                ) : (
                                  <MapPin className="h-3.5 w-3.5" />
                                )}
                                {slot.format}
                              </span>
                            </div>
                            <div className="flex items-center gap-4">
                              <AvailabilityIndicator
                                enrolled={slot.enrolled}
                                max={slot.maxStudents}
                              />
                              <Link
                                href={`/contact?slot=${slot.id}`}
                                className={cn(
                                  "inline-flex items-center justify-center rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors",
                                  isFull
                                    ? "bg-maroon-dark/10 text-maroon-dark/40 pointer-events-none"
                                    : "bg-saffron text-white hover:bg-saffron-dark"
                                )}
                                aria-disabled={isFull}
                                tabIndex={isFull ? -1 : undefined}
                              >
                                {isFull ? "Full" : "Book This Slot"}
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </SectionContainer>

      {/* Mobile Note + CTA */}
      <SectionContainer bg="parchment" withDivider>
        <FadeIn>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-maroon mb-3">
              Ready to Start?
            </h2>
            <p className="text-maroon-dark/70 max-w-xl mx-auto mb-6">
              Select a slot above or contact us for a personalized schedule
              recommendation. Trial lessons are available for all new students.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-saffron px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark"
            >
              Enroll Now
            </Link>
          </div>
        </FadeIn>
      </SectionContainer>
    </>
  );
}
