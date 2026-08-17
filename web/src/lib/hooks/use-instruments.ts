"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { InstrumentView } from "@/lib/types";
import type { InstrumentUpdateInput } from "@/lib/schemas";

async function fetchInstruments(): Promise<InstrumentView[]> {
  const res = await fetch("/api/instruments");
  if (!res.ok) throw new Error("Failed to load instruments");
  return res.json();
}

export function useInstruments() {
  return useQuery({ queryKey: ["instruments"], queryFn: fetchInstruments });
}

export function useUpdateInstrument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      slug,
      ...body
    }: InstrumentUpdateInput & { slug: string }) => {
      const res = await fetch(`/api/instruments/${slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Failed to save");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["instruments"] }),
  });
}
