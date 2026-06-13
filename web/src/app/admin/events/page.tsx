"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2, Loader2, Pencil, CalendarDays, X } from "lucide-react";
import {
  useEvents,
  useCreateEvent,
  useUpdateEvent,
  useDeleteEvent,
} from "@/lib/hooks/use-events";
import type { EventView } from "@/lib/types";
import { AdminHeader } from "@/components/admin/admin-header";

function toLocalInput(iso: string): string {
  // ISO -> "YYYY-MM-DDTHH:mm" for <input type=datetime-local>
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

function formatWhen(iso: string): string {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

const EMPTY = { title: "", startsAt: "", location: "", description: "" };

export default function AdminEventsPage() {
  const { data: events, isLoading } = useEvents();
  const create = useCreateEvent();
  const update = useUpdateEvent();
  const del = useDeleteEvent();

  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { upcoming, past } = useMemo(() => {
    const up: EventView[] = [];
    const pa: EventView[] = [];
    (events ?? []).forEach((e) => (e.isPast ? pa : up).push(e));
    up.sort((a, b) => +new Date(a.startsAt) - +new Date(b.startsAt));
    pa.sort((a, b) => +new Date(b.startsAt) - +new Date(a.startsAt));
    return { upcoming: up, past: pa };
  }, [events]);

  function startEdit(e: EventView) {
    setEditingId(e.id);
    setForm({
      title: e.title,
      startsAt: toLocalInput(e.startsAt),
      location: e.location,
      description: e.description ?? "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(EMPTY);
    setEditingId(null);
    setError(null);
  }

  async function handleSubmit() {
    setError(null);
    if (!form.title.trim() || !form.startsAt || !form.location.trim()) {
      return setError("Title, date & time, and location are required.");
    }
    const payload = {
      title: form.title.trim(),
      startsAt: new Date(form.startsAt).toISOString(),
      location: form.location.trim(),
      description: form.description.trim() || null,
    };
    try {
      if (editingId) {
        await update.mutateAsync({ id: editingId, ...payload });
      } else {
        await create.mutateAsync(payload);
      }
      resetForm();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save event");
    }
  }

  const saving = create.isPending || update.isPending;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <AdminHeader
        title="Events"
        subtitle="Add community events. Once an event's date passes, it moves to Past Events automatically."
      />

      {/* Form */}
      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-maroon-dark">
            {editingId ? "Edit Event" : "Create New Event"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-maroon-dark/60 hover:text-maroon-dark"
            >
              <X className="h-3.5 w-3.5" /> Cancel edit
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Event title *
            </label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Date &amp; time *
            </label>
            <input
              type="datetime-local"
              value={form.startsAt}
              onChange={(e) => setForm({ ...form, startsAt: e.target.value })}
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Location (address or virtual link) *
            </label>
            <input
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Venue & address, or a Zoom link"
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm leading-relaxed focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
        </div>

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {editingId ? "Save Changes" : "Create Event"}
        </button>
      </div>

      {/* Lists */}
      {isLoading ? (
        <p className="text-sm text-maroon-dark/50">Loading…</p>
      ) : (
        <div className="space-y-8">
          <EventSection
            label={`Upcoming (${upcoming.length})`}
            events={upcoming}
            empty="No upcoming events."
            onEdit={startEdit}
            onDelete={(id) => del.mutate(id)}
            formatWhen={formatWhen}
          />
          {past.length > 0 && (
            <EventSection
              label={`Past Events (${past.length})`}
              events={past}
              dim
              onEdit={startEdit}
              onDelete={(id) => del.mutate(id)}
              formatWhen={formatWhen}
            />
          )}
        </div>
      )}
    </div>
  );
}

function EventSection({
  label,
  events,
  empty,
  dim,
  onEdit,
  onDelete,
  formatWhen,
}: {
  label: string;
  events: EventView[];
  empty?: string;
  dim?: boolean;
  onEdit: (e: EventView) => void;
  onDelete: (id: string) => void;
  formatWhen: (iso: string) => string;
}) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-maroon-dark/50">
        {label}
      </h2>
      {events.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-maroon-dark/20 py-10 text-maroon-dark/40">
          <CalendarDays className="mb-2 h-7 w-7" />
          <p className="text-sm">{empty}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {events.map((e) => (
            <div
              key={e.id}
              className={`flex items-start gap-4 rounded-xl border border-maroon-dark/10 bg-white p-4 shadow-sm ${
                dim ? "opacity-70" : ""
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-maroon-dark">{e.title}</p>
                <p className="mt-0.5 text-xs font-medium text-saffron">
                  {formatWhen(e.startsAt)}
                </p>
                <p className="mt-0.5 text-xs text-maroon-dark/60">{e.location}</p>
                {e.description && (
                  <p className="mt-1.5 text-xs text-maroon-dark/50 line-clamp-2">
                    {e.description}
                  </p>
                )}
              </div>
              <div className="flex flex-shrink-0 gap-1">
                <button
                  type="button"
                  onClick={() => onEdit(e)}
                  className="rounded-lg p-2 text-maroon-dark/60 hover:bg-ivory hover:text-maroon-dark"
                  aria-label="Edit event"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(e.id)}
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete event"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
