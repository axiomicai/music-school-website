import Link from "next/link";
import { DEMO_CLASS_SLOTS } from "@/lib/data/demo";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { cn } from "@/lib/utils";

const DAYS_ORDER = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export function SchedulePreview() {
  // Group slots by day
  const slotsByDay = DAYS_ORDER.map((day) => ({
    day,
    slots: DEMO_CLASS_SLOTS.filter((slot) => slot.day === day),
  }));

  return (
    <SectionContainer bg="parchment" withDivider id="schedule">
      <SectionHeader
        title="Weekly Schedule"
        subtitle="Find the right class for your level and instrument"
      />

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse" aria-label="Weekly class schedule">
          <thead>
            <tr>
              {DAYS_ORDER.map((day) => (
                <th
                  key={day}
                  className="px-3 py-3 text-xs font-semibold uppercase tracking-wider text-maroon-dark/60 border-b-2 border-gold/30 text-center"
                >
                  {day.slice(0, 3)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {slotsByDay.map(({ day, slots }) => (
                <td key={day} className="px-2 py-3 align-top text-center">
                  {slots.length === 0 ? (
                    <span className="text-xs text-maroon-dark/30">&mdash;</span>
                  ) : (
                    <div className="flex flex-col gap-2">
                      {slots.map((slot) => (
                        <div
                          key={slot.id}
                          className={cn(
                            "rounded-lg px-3 py-2 text-xs",
                            slot.instrument === "Sitar"
                              ? "bg-saffron/15 text-saffron-dark border border-saffron/25"
                              : "bg-teal/15 text-teal-dark border border-teal/25"
                          )}
                        >
                          <p className="font-semibold">{slot.instrument}</p>
                          <p className="mt-0.5 text-[11px] opacity-80">
                            {slot.level}
                          </p>
                          <p className="mt-0.5 text-[11px] opacity-70">
                            {slot.time}
                          </p>
                          <p className="mt-1 text-[10px] opacity-60">
                            {slot.enrolled}/{slot.maxStudents} enrolled
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden space-y-3">
        {DEMO_CLASS_SLOTS.map((slot) => (
          <div
            key={slot.id}
            className={cn(
              "rounded-lg px-4 py-3 flex items-center justify-between",
              slot.instrument === "Sitar"
                ? "bg-saffron/15 border border-saffron/25"
                : "bg-teal/15 border border-teal/25"
            )}
          >
            <div>
              <p className="font-semibold text-sm text-maroon-dark">
                {slot.instrument} &middot; {slot.level}
              </p>
              <p className="text-xs text-maroon-dark/60 mt-0.5">
                {slot.day} at {slot.time} &middot; {slot.duration} min &middot;{" "}
                {slot.format}
              </p>
            </div>
            <div className="text-right">
              <span
                className={cn(
                  "inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  slot.enrolled >= slot.maxStudents
                    ? "bg-maroon/10 text-maroon"
                    : "bg-gold/20 text-gold-dark"
                )}
              >
                {slot.enrolled >= slot.maxStudents
                  ? "Full"
                  : `${slot.maxStudents - slot.enrolled} spots`}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Legend + Link */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-xs text-maroon-dark/60">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm bg-saffron/30" aria-hidden="true" />
            Sitar
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded-sm bg-teal/30" aria-hidden="true" />
            Sarod
          </span>
        </div>
        <Link
          href="/schedule"
          className="text-saffron font-semibold hover:text-saffron-dark transition-colors inline-flex items-center gap-2 text-sm"
          aria-label="View the full schedule"
        >
          View Full Schedule
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </SectionContainer>
  );
}
