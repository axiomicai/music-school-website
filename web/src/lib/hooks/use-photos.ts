"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBrowserClient,
  isSupabaseConfiguredClient,
} from "@/lib/supabase-browser";
import { resizeImage } from "@/lib/image-resize";
import type { PhotoView } from "@/lib/types";

async function fetchPhotos(): Promise<PhotoView[]> {
  const res = await fetch("/api/photos");
  if (!res.ok) throw new Error("Failed to load photos");
  return res.json();
}

export function usePhotos() {
  return useQuery({ queryKey: ["photos"], queryFn: fetchPhotos });
}

export interface UploadInput {
  file: File;
  altText: string;
  caption: string;
}

export function useUploadPhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ file, altText, caption }: UploadInput) => {
      const { blob, ext } = await resizeImage(file);
      let storagePath = "";

      if (isSupabaseConfiguredClient()) {
        const supabase = createBrowserClient();
        storagePath = `${crypto.randomUUID()}.${ext}`;
        const { error } = await supabase.storage
          .from("photos")
          .upload(storagePath, blob, {
            contentType: blob.type,
            upsert: false,
          });
        if (error) throw new Error(error.message);
      }

      const res = await fetch("/api/photos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storagePath, altText, caption }),
      });
      if (!res.ok) throw new Error("Failed to save photo");
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] }),
  });
}

export function useDeletePhoto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/photos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete photo");
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["photos"] }),
  });
}
