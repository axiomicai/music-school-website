import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { getPhotos } from "@/lib/queries/photos";
import { photoCreateSchema } from "@/lib/schemas";

export async function GET() {
  return NextResponse.json(await getPhotos());
}

export async function POST(request: Request) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = photoCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, demo: true }, { status: 201 });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("photos")
    .insert({
      storage_path: parsed.data.storagePath,
      alt_text: parsed.data.altText,
      caption: parsed.data.caption ?? null,
      category: parsed.data.category,
      sort_order: parsed.data.sortOrder ?? 0,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Photos feed the student montage and the homepage hero carousel.
  revalidatePath("/students");
  revalidatePath("/");
  return NextResponse.json(data, { status: 201 });
}
