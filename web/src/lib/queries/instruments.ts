import { createAnonServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { InstrumentView } from "@/lib/types";
import { INSTRUMENTS } from "@/lib/data/demo";

interface InstrumentRow {
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  history: string | null;
  image_path: string | null;
  sort_order: number;
}

/** The bundled draft copy, used in demo mode and as a per-field fallback. */
function bundled(slug: string) {
  return INSTRUMENTS.find((i) => i.slug === slug);
}

function demoInstruments(): InstrumentView[] {
  return INSTRUMENTS.map((i, idx) => ({
    slug: i.slug,
    name: i.name,
    tagline: i.tagline,
    description: i.description,
    history: i.history,
    image: i.image,
    sortOrder: idx,
  }));
}

export async function getInstruments(): Promise<InstrumentView[]> {
  if (!isSupabaseConfigured()) return demoInstruments();

  const supabase = await createAnonServerClient();
  const { data, error } = await supabase
    .from("instruments")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return demoInstruments();

  // Migration 0006 seeds rows with empty text, so an un-edited instrument falls
  // back to the bundled draft rather than rendering a blank page.
  return (data as InstrumentRow[]).map((row) => {
    const fallback = bundled(row.slug);
    return {
      slug: row.slug,
      name: row.name || fallback?.name || row.slug,
      tagline: row.tagline || fallback?.tagline || "",
      description: row.description || fallback?.description || "",
      history: row.history || fallback?.history || "",
      image: row.image_path || fallback?.image || "",
      sortOrder: row.sort_order,
    };
  });
}
