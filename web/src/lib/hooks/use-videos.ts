"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { VideoView, VideoCategory } from "@/lib/types";

async function fetchVideos(): Promise<VideoView[]> {
  const res = await fetch("/api/videos");
  if (!res.ok) throw new Error("Failed to load videos");
  return res.json();
}

export function useVideos() {
  return useQuery({ queryKey: ["videos"], queryFn: fetchVideos });
}

export interface AddVideoInput {
  title: string;
  url: string;
  category: VideoCategory;
}

export function useAddVideo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AddVideoInput) => {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Failed to add video");
      }
      return res.json();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["videos"] }),
  });
}

export function useDeleteVideo() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/videos/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete video");
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["videos"] }),
  });
}
