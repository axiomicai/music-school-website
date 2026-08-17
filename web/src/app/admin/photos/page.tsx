"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { UploadCloud, Trash2, Loader2, ImageIcon } from "lucide-react";
import {
  usePhotos,
  useUploadPhoto,
  useDeletePhoto,
  useUpdatePhotoCategory,
} from "@/lib/hooks/use-photos";
import { AdminHeader } from "@/components/admin/admin-header";
import type { PhotoCategory } from "@/lib/types";

export default function AdminPhotosPage() {
  const { data: photos, isLoading } = usePhotos();
  const upload = useUploadPhoto();
  const del = useDeletePhoto();
  const recat = useUpdatePhotoCategory();
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState<PhotoCategory>("Student");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function selectFile(f: File | undefined) {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    setError(null);
    setFile(f);
    setPreview(URL.createObjectURL(f));
    if (!altText) setAltText(f.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "));
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setAltText("");
    setCaption("");
    if (inputRef.current) inputRef.current.value = "";
  }

  async function handleUpload() {
    if (!file || !altText.trim()) {
      setError("An image and alt text are required.");
      return;
    }
    try {
      await upload.mutateAsync({
        file,
        altText: altText.trim(),
        caption: caption.trim(),
        category,
      });
      reset();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <AdminHeader
        title="Photos"
        subtitle="Upload images for the gallery. They're optimized automatically — no formatting needed."
      />

      {/* Uploader */}
      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            selectFile(e.dataTransfer.files[0]);
          }}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
            dragging
              ? "border-saffron bg-saffron/5"
              : "border-maroon-dark/20 hover:border-saffron/50 hover:bg-ivory"
          }`}
        >
          {preview ? (
            <Image
              src={preview}
              alt="Preview"
              width={240}
              height={160}
              unoptimized
              className="mb-3 max-h-40 w-auto rounded-lg object-contain"
            />
          ) : (
            <UploadCloud className="mb-3 h-10 w-10 text-saffron/70" />
          )}
          <p className="text-sm font-medium text-maroon-dark">
            {file ? file.name : "Drag & drop an image, or click to choose"}
          </p>
          <p className="mt-1 text-xs text-maroon-dark/50">
            JPG, PNG or WebP — resized for the web on upload
          </p>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => selectFile(e.target.files?.[0])}
          />
        </div>

        {file && (
          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
                Alt text (describes the image, for accessibility) *
              </label>
              <input
                value={altText}
                onChange={(e) => setAltText(e.target.value)}
                className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-maroon-dark/70">
                Caption (optional)
              </label>
              <input
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full rounded-lg border border-maroon-dark/20 px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>
            <div>
              <label
                htmlFor="photo-category"
                className="mb-1 block text-xs font-medium text-maroon-dark/70"
              >
                Where should this photo appear?
              </label>
              <select
                id="photo-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PhotoCategory)}
                className="w-full rounded-lg border border-maroon-dark/20 bg-white px-3 py-2 text-sm focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              >
                <option value="Student">Student gallery</option>
                <option value="Event">Homepage carousel &amp; events</option>
                <option value="General">Don&rsquo;t show yet</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleUpload}
                disabled={upload.isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-saffron-dark disabled:opacity-60"
              >
                {upload.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UploadCloud className="h-4 w-4" />
                )}
                Upload Photo
              </button>
              <button
                type="button"
                onClick={reset}
                className="text-sm text-maroon-dark/60 hover:text-maroon-dark"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {error && <p className="mt-3 text-xs text-red-600">{error}</p>}
      </div>

      {/* Grid */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-maroon-dark/50">
          Uploaded Photos {photos ? `(${photos.length})` : ""}
        </h2>
        {isLoading ? (
          <p className="text-sm text-maroon-dark/50">Loading…</p>
        ) : !photos || photos.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-maroon-dark/20 py-12 text-maroon-dark/40">
            <ImageIcon className="mb-2 h-8 w-8" />
            <p className="text-sm">No photos yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((p) => (
              <div
                key={p.id}
                className="group relative overflow-hidden rounded-xl border border-maroon-dark/10 bg-white shadow-sm"
              >
                <div className="relative aspect-square bg-ivory-dark">
                  <Image
                    src={p.publicUrl}
                    alt={p.altText}
                    fill
                    sizes="(max-width:768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                {p.caption && (
                  <p className="truncate px-2.5 pt-2 text-xs text-maroon-dark/70">
                    {p.caption}
                  </p>
                )}

                {/* Where this photo appears — changeable after upload, so a
                    picture can be moved into or out of the homepage carousel
                    without deleting and re-uploading it. */}
                <div className="px-2.5 pb-2.5 pt-2">
                  <label className="sr-only" htmlFor={`cat-${p.id}`}>
                    Where {p.altText} appears
                  </label>
                  <select
                    id={`cat-${p.id}`}
                    value={p.category}
                    disabled={recat.isPending}
                    onChange={(e) =>
                      recat.mutate({
                        id: p.id,
                        category: e.target.value as PhotoCategory,
                      })
                    }
                    className="w-full rounded-md border border-maroon-dark/20 bg-white px-2 py-1.5 text-xs text-maroon-dark focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron disabled:opacity-60"
                  >
                    <option value="Student">Student gallery</option>
                    <option value="Event">Homepage carousel</option>
                    <option value="General">Not shown</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => del.mutate(p.id)}
                  disabled={del.isPending}
                  className="absolute right-2 top-2 rounded-lg bg-white/90 p-1.5 text-red-600 opacity-0 shadow-sm transition-opacity hover:bg-white group-hover:opacity-100"
                  aria-label="Delete photo"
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
