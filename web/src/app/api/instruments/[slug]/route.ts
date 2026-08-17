import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { instrumentUpdateSchema } from "@/lib/schemas";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { slug } = await params;

  const body = await request.json().catch(() => null);
  const parsed = instrumentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    // Demo mode: accept the request so the admin UI is explorable, but say
    // plainly that nothing was written.
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("instruments")
    .update({
      tagline: parsed.data.tagline,
      description: parsed.data.description,
      history: parsed.data.history,
    })
    .eq("slug", slug)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });

  revalidatePath("/instruments");
  return NextResponse.json(data);
}
