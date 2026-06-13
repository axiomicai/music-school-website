import { createAnonServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { FeesView } from "@/lib/types";
import { demoFees } from "./demo-adapters";

interface FeesRow {
  hourly_rate: number | string;
  half_hourly_rate: number | string;
  policy_text: string;
  updated_at: string;
}

export async function getFees(): Promise<FeesView> {
  if (!isSupabaseConfigured()) return demoFees();

  const supabase = await createAnonServerClient();
  const { data, error } = await supabase
    .from("fees")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) return demoFees();

  const row = data as FeesRow;
  return {
    hourlyRate: Number(row.hourly_rate),
    halfHourlyRate: Number(row.half_hourly_rate),
    policyText: row.policy_text,
    updatedAt: row.updated_at,
  };
}
