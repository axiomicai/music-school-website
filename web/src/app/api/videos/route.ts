import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { verifyJWT } from "@/lib/auth";
import { createServerClient, isSupabaseConfigured } from "@/lib/supabase";
import { getVideos } from "@/lib/queries/videos";
import { videoCreateSchema } from "@/lib/schemas";
import { parseVideoUrl, fetchVimeoThumbnail } from "@/lib/video-url";

export async function GET() {
  return NextResponse.json(await getVideos());
}

export async function POST(request: Request) {
  const admin = await verifyJWT();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = videoCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid input", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const meta = parseVideoUrl(parsed.data.url);
  if (!meta) {
    return NextResponse.json(
      { error: "Please paste a valid YouTube or Vimeo link." },
      { status: 400 }
    );
  }

  let thumbnailUrl = meta.thumbnailUrl;
  if (meta.provider === "vimeo" && !thumbnailUrl) {
    thumbnailUrl =
      (await fetchVimeoThumbnail(parsed.data.url)) || "/images/placeholder-video.svg";
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, demo: true }, { status: 201 });
  }

  const supabase = await createServerClient();
  const { data, error } = await supabase
    .from("videos")
    .insert({
      title: parsed.data.title,
      url: parsed.data.url,
      provider: meta.provider,
      video_id: meta.videoId,
      thumbnail_url: thumbnailUrl,
      category: parsed.data.category,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  revalidatePath("/videos");
  return NextResponse.json(data, { status: 201 });
}
