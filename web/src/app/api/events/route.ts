import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { getAllEvents } from "@/lib/queries/events";
import { eventCreateSchema } from "@/lib/schemas";

export async function GET() {
  return NextResponse.json(await getAllEvents());
}

export async function POST(request: Request) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = eventCreateSchema.safeParse(body);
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
    .from("events")
    .insert({
      title: parsed.data.title,
      starts_at: new Date(parsed.data.startsAt).toISOString(),
      location: parsed.data.location,
      description: parsed.data.description ?? null,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/events");
  return NextResponse.json(data, { status: 201 });
}
