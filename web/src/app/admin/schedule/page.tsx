"use client";

import { DEMO_CLASS_SLOTS } from "@/lib/data/demo";
import {
  Calendar,
  Plus,
  Pencil,
  Trash2,
  Users,
  Clock,
  Monitor,
  MapPin,
} from "lucide-react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const INSTRUMENT_COLORS: Record<string, { bg: string; border: string; text: string }> = {
  Sitar: {
    bg: "bg-saffron/10",
    border: "border-saffron/30",
    text: "text-saffron-dark",
  },
  Sarod: {
    bg: "bg-teal/10",
    border: "border-teal/30",
    text: "text-teal",
  },
};

export default function SchedulePage() {
  const slotsByDay = DAYS.map((day) => ({
    day,
    slots: DEMO_CLASS_SLOTS.filter((s) => s.day === day),
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-maroon-dark">Schedule</h1>
          <p className="mt-1 text-sm text-maroon-dark/60">
            Weekly class schedule management
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-saffron-dark transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Class Slot
        </button>
      </div>

      {/* Week grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {slotsByDay.map(({ day, slots }) => (
          <div
            key={day}
            className="rounded-xl border border-maroon-dark/10 bg-white shadow-sm"
          >
            {/* Day header */}
            <div className="border-b border-maroon-dark/10 px-4 py-3 bg-ivory/50">
              <h3 className="text-sm font-semibold text-maroon-dark">{day}</h3>
              <p className="text-xs text-maroon-dark/40">
                {slots.length} class{slots.length !== 1 ? "es" : ""}
              </p>
            </div>

            {/* Slots */}
            <div className="p-3 space-y-3">
              {slots.length === 0 ? (
                <p className="py-6 text-center text-xs text-maroon-dark/30">
                  No classes
                </p>
              ) : (
                slots.map((slot) => {
                  const colors = INSTRUMENT_COLORS[slot.instrument] ?? {
                    bg: "bg-gray-50",
                    border: "border-gray-200",
                    text: "text-gray-700",
                  };
                  return (
                    <div
                      key={slot.id}
                      className={`rounded-lg border p-3 ${colors.bg} ${colors.border}`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`text-sm font-semibold ${colors.text}`}>
                            {slot.instrument}
                          </p>
                          <p className="text-xs text-maroon-dark/60">
                            {slot.level}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <button
                            type="button"
                            title="Edit"
                            className="rounded p-1 text-maroon-dark/30 hover:text-maroon-dark transition-colors"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Delete"
                            className="rounded p-1 text-maroon-dark/30 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-maroon-dark/60">
                          <Clock className="h-3 w-3" />
                          {slot.time} ({slot.duration} min)
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-maroon-dark/60">
                          {slot.format === "Online" ? (
                            <Monitor className="h-3 w-3" />
                          ) : (
                            <MapPin className="h-3 w-3" />
                          )}
                          {slot.format}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-maroon-dark/60">
                          <Users className="h-3 w-3" />
                          {slot.enrolled}/{slot.maxStudents} enrolled
                        </div>
                      </div>

                      {/* Enrollment warning */}
                      {slot.enrolled < 2 && (
                        <div className="mt-2 rounded bg-gold/20 px-2 py-1 text-xs text-gold-dark">
                          Low enrollment
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-maroon-dark/50">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-saffron/30" /> Sitar
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-teal/30" /> Sarod
        </span>
      </div>
    </div>
  );
}
