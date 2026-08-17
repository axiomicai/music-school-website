import { createAnonServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { PhotoCategory, PhotoView } from "@/lib/types";
import { demoPhotos } from "./demo-adapters";

interface PhotoRow {
  id: string;
  storage_path: string;
  alt_text: string;
  caption: string | null;
  category: PhotoCategory | null;
  sort_order: number;
  created_at: string;
}

/** Photos for one section of the site. See PhotoCategory in lib/types.ts. */
export async function getPhotosByCategory(
  category: PhotoCategory
): Promise<PhotoView[]> {
  const all = await getPhotos();
  return all.filter((p) => p.category === category);
}

export async function getPhotos(): Promise<PhotoView[]> {
  if (!isSupabaseConfigured()) return demoPhotos();

  const supabase = await createAnonServerClient();
  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return (data as PhotoRow[]).map((row) => {
    const { data: pub } = supabase.storage
      .from("photos")
      .getPublicUrl(row.storage_path);
    return {
      id: row.id,
      publicUrl: pub.publicUrl,
      storagePath: row.storage_path,
      altText: row.alt_text,
      caption: row.caption,
      // Rows predating migration 0005 have no category; treat as unplaced.
      category: row.category ?? "General",
      sortOrder: row.sort_order,
      createdAt: row.created_at,
    };
  });
}
