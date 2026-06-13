import { createAnonServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { EventView } from "@/lib/types";
import { demoEvents } from "./demo-adapters";

interface EventRow {
  id: string;
  title: string;
  starts_at: string;
  location: string;
  description: string | null;
}

function toView(row: EventRow, now: number): EventView {
  return {
    id: row.id,
    title: row.title,
    startsAt: row.starts_at,
    location: row.location,
    description: row.description,
    isPast: new Date(row.starts_at).getTime() < now,
  };
}

async function fetchEvents(scope: "upcoming" | "past"): Promise<EventView[]> {
  const nowIso = new Date().toISOString();
  const supabase = await createAnonServerClient();
  const query = supabase.from("events").select("*");

  if (scope === "upcoming") {
    query.gte("starts_at", nowIso).order("starts_at", { ascending: true });
  } else {
    query.lt("starts_at", nowIso).order("starts_at", { ascending: false });
  }

  const { data, error } = await query;
  if (error || !data) return [];
  const now = Date.now();
  return (data as EventRow[]).map((r) => toView(r, now));
}

export async function getUpcomingEvents(): Promise<EventView[]> {
  if (!isSupabaseConfigured()) {
    return demoEvents()
      .filter((e) => !e.isPast)
      .sort((a, b) => +new Date(a.startsAt) - +new Date(b.startsAt));
  }
  return fetchEvents("upcoming");
}

export async function getAllEvents(): Promise<EventView[]> {
  if (!isSupabaseConfigured()) {
    return demoEvents().sort(
      (a, b) => +new Date(b.startsAt) - +new Date(a.startsAt)
    );
  }
  const supabase = await createAnonServerClient();
  const { data, error } = await supabase
    .from("events")
    .select("*")
    .order("starts_at", { ascending: false });
  if (error || !data) return [];
  const now = Date.now();
  return (data as EventRow[]).map((r) => toView(r, now));
}

export async function getPastEvents(): Promise<EventView[]> {
  if (!isSupabaseConfigured()) {
    return demoEvents()
      .filter((e) => e.isPast)
      .sort((a, b) => +new Date(b.startsAt) - +new Date(a.startsAt));
  }
  return fetchEvents("past");
}
