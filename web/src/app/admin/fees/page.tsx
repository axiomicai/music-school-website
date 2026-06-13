"use client";

import { useEffect, useState } from "react";
import { Save, Loader2, Check } from "lucide-react";
import { useFees, useUpdateFees } from "@/lib/hooks/use-fees";
import { AdminHeader } from "@/components/admin/admin-header";

export default function AdminFeesPage() {
  const { data: fees, isLoading } = useFees();
  const update = useUpdateFees();

  const [hourlyRate, setHourlyRate] = useState("");
  const [halfHourlyRate, setHalfHourlyRate] = useState("");
  const [policyText, setPolicyText] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (fees) {
      setHourlyRate(String(fees.hourlyRate));
      setHalfHourlyRate(String(fees.halfHourlyRate));
      setPolicyText(fees.policyText);
    }
  }, [fees]);

  async function handleSave() {
    setError(null);
    setSaved(false);
    try {
      await update.mutateAsync({
        hourlyRate: Number(hourlyRate) || 0,
        halfHourlyRate: Number(halfHourlyRate) || 0,
        policyText,
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save");
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <AdminHeader
        title="Fees & Policies"
        subtitle="Set your lesson rates and the financial-aid note shown on the Fees page."
      />

      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm">
        {isLoading ? (
          <p className="text-sm text-maroon-dark/50">Loading…</p>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
                  Hourly rate ($)
                </label>
                <input
                  type="number"
                  min={0}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(e.target.value)}
                  className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
                  Half-hour rate ($)
                </label>
                <input
                  type="number"
                  min={0}
                  value={halfHourlyRate}
                  onChange={(e) => setHalfHourlyRate(e.target.value)}
                  className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
                Financial aid / work-trade policy
              </label>
              <textarea
                rows={6}
                value={policyText}
                onChange={(e) => setPolicyText(e.target.value)}
                className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm leading-relaxed focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
              <p className="mt-1 text-xs text-maroon-dark/40">
                Shown verbatim on the public Fees page.
              </p>
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            <button
              type="button"
              onClick={handleSave}
              disabled={update.isPending}
              className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-60"
            >
              {update.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : saved ? (
                <Check className="h-4 w-4" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              {saved ? "Saved" : "Save Changes"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
