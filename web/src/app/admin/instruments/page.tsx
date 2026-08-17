"use client";

import { useEffect, useState } from "react";
import { Loader2, Check, Music2 } from "lucide-react";
import { useInstruments, useUpdateInstrument } from "@/lib/hooks/use-instruments";
import { AdminHeader } from "@/components/admin/admin-header";
import type { InstrumentView } from "@/lib/types";

function InstrumentEditor({ instrument }: { instrument: InstrumentView }) {
  const update = useUpdateInstrument();

  const [tagline, setTagline] = useState(instrument.tagline);
  const [description, setDescription] = useState(instrument.description);
  const [history, setHistory] = useState(instrument.history);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Re-sync if the query refetches with newer text.
  useEffect(() => {
    setTagline(instrument.tagline);
    setDescription(instrument.description);
    setHistory(instrument.history);
  }, [instrument.tagline, instrument.description, instrument.history]);

  const dirty =
    tagline !== instrument.tagline ||
    description !== instrument.description ||
    history !== instrument.history;

  async function handleSave() {
    setError(null);
    try {
      await update.mutateAsync({ slug: instrument.slug, tagline, description, history });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-maroon-dark/20 bg-white px-3 py-2 text-sm leading-relaxed focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron";

  return (
    <section className="rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-saffron/10">
          <Music2 className="h-4 w-4 text-saffron" />
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon">
          {instrument.name}
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor={`${instrument.slug}-tagline`}
            className="mb-1 block text-xs font-medium text-maroon-dark/70"
          >
            Tagline — the one line under the instrument name
          </label>
          <input
            id={`${instrument.slug}-tagline`}
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${instrument.slug}-description`}
            className="mb-1 block text-xs font-medium text-maroon-dark/70"
          >
            Description — what the instrument is and how it is played.
            Leave a blank line between paragraphs.
          </label>
          <textarea
            id={`${instrument.slug}-description`}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={12}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${instrument.slug}-history`}
            className="mb-1 block text-xs font-medium text-maroon-dark/70"
          >
            History — where it comes from. Leave a blank line between paragraphs.
          </label>
          <textarea
            id={`${instrument.slug}-history`}
            value={history}
            onChange={(e) => setHistory(e.target.value)}
            rows={12}
            className={fieldClass}
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={!dirty || update.isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-50"
          >
            {update.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Save {instrument.name}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-green-700">
              <Check className="h-4 w-4" />
              Saved
            </span>
          )}
          {dirty && !update.isPending && !saved && (
            <span className="text-sm text-maroon-dark/50">Unsaved changes</span>
          )}
        </div>
      </div>
    </section>
  );
}

export default function AdminInstrumentsPage() {
  const { data: instruments, isLoading } = useInstruments();

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <AdminHeader
        title="Instruments"
        subtitle="Edit the write-ups shown on the public Instruments page. Text is saved exactly as typed."
      />

      {isLoading ? (
        <div className="flex justify-center py-16 text-maroon-dark/40">
          <Loader2 className="h-6 w-6 animate-spin" />
        </div>
      ) : (
        <div className="space-y-8">
          {(instruments ?? []).map((i) => (
            <InstrumentEditor key={i.slug} instrument={i} />
          ))}
        </div>
      )}
    </div>
  );
}
