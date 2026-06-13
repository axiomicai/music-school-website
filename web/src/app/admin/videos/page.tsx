"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, Trash2, Loader2, Video as VideoIcon } from "lucide-react";
import { useVideos, useAddVideo, useDeleteVideo } from "@/lib/hooks/use-videos";
import { parseVideoUrl } from "@/lib/video-url";
import type { VideoCategory } from "@/lib/types";
import { AdminHeader } from "@/components/admin/admin-header";

export default function AdminVideosPage() {
  const { data: videos, isLoading } = useVideos();
  const add = useAddVideo();
  const del = useDeleteVideo();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState<VideoCategory>("Teacher");
  const [error, setError] = useState<string | null>(null);

  const preview = parseVideoUrl(url);

  async function handleAdd() {
    setError(null);
    if (!title.trim()) return setError("Please enter a title.");
    if (!preview) return setError("Please paste a valid YouTube or Vimeo link.");
    try {
      await add.mutateAsync({ title: title.trim(), url: url.trim(), category });
      setTitle("");
      setUrl("");
      setCategory("Teacher");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to add video");
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <AdminHeader
        title="Videos"
        subtitle="Paste a YouTube or Vimeo link — we fetch the thumbnail and embed it. No files to upload."
      />

      {/* Add form */}
      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Video title *
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Raga Yaman — Evening Performance"
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              YouTube or Vimeo URL *
            </label>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=…"
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as VideoCategory)}
              className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            >
              <option value="Teacher">Teacher</option>
              <option value="Student">Student</option>
            </select>
          </div>
        </div>

        {preview?.provider === "youtube" && (
          <div className="mt-4 flex items-center gap-3">
            <Image
              src={preview.thumbnailUrl}
              alt="Thumbnail preview"
              width={120}
              height={68}
              className="rounded-md border border-maroon-dark/10"
            />
            <span className="text-xs text-maroon-dark/50">
              Thumbnail preview ({preview.provider})
            </span>
          </div>
        )}

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}

        <button
          type="button"
          onClick={handleAdd}
          disabled={add.isPending}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-60"
        >
          {add.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          Add Video
        </button>
      </div>

      {/* List */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-maroon-dark/50">
          Videos {videos ? `(${videos.length})` : ""}
        </h2>
        {isLoading ? (
          <p className="text-sm text-maroon-dark/50">Loading…</p>
        ) : !videos || videos.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-maroon-dark/20 py-12 text-maroon-dark/40">
            <VideoIcon className="mb-2 h-8 w-8" />
            <p className="text-sm">No videos yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {videos.map((v) => (
              <div
                key={v.id}
                className="flex items-center gap-4 rounded-xl border border-maroon-dark/10 bg-white p-3 shadow-sm"
              >
                <div className="relative h-16 w-28 flex-shrink-0 overflow-hidden rounded-md bg-ivory-dark">
                  <Image
                    src={v.thumbnailUrl}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-maroon-dark">
                    {v.title}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-saffron/10 px-2 py-0.5 text-[11px] font-medium text-saffron">
                    {v.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => del.mutate(v.id)}
                  disabled={del.isPending}
                  className="flex-shrink-0 rounded-lg p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete video"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
