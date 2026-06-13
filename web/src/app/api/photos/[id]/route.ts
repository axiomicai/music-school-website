import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = await createServerClient();

  // Look up the storage path so we can remove the object too.
  const { data: row } = await supabase
    .from("photos")
    .select("storage_path")
    .eq("id", id)
    .maybeSingle();

  if (row?.storage_path) {
    await supabase.storage.from("photos").remove([row.storage_path]);
  }

  const { error } = await supabase.from("photos").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/gallery");
  return NextResponse.json({ ok: true });
}
