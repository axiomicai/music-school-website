"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FeesView } from "@/lib/types";
import type { FeesUpdateInput } from "@/lib/schemas";

async function fetchFees(): Promise<FeesView> {
  const res = await fetch("/api/fees");
  if (!res.ok) throw new Error("Failed to load fees");
  return res.json();
}

export function useFees() {
  return useQuery({ queryKey: ["fees"], queryFn: fetchFees });
}

export function useUpdateFees() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: FeesUpdateInput) => {
      const res = await fetch("/api/fees", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error("Failed to save fees");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  });
}
