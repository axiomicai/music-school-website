import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { getFees } from "@/lib/queries/fees";
import { feesUpdateSchema } from "@/lib/schemas";

export async function GET() {
  return NextResponse.json(await getFees());
}

export async function PUT(request: Request) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = feesUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, demo: true });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("fees")
    .update({
      hourly_rate: parsed.data.hourlyRate,
      half_hourly_rate: parsed.data.halfHourlyRate,
      policy_text: parsed.data.policyText,
    })
    .eq("id", 1)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/fees");
  return NextResponse.json(data);
}
