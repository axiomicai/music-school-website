import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "i.vimeocdn.com" },
      // Supabase Storage public objects (any project ref)
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },

  // The 2026-08 IA revamp collapsed nine tabs into six. These URLs may already
  // be shared or indexed, so every retired path keeps working permanently.
  async redirects() {
    return [
      { source: "/vision", destination: "/#mission", permanent: true },
      { source: "/teacher", destination: "/teachers", permanent: true },
      { source: "/approach", destination: "/lessons", permanent: true },
      { source: "/schedule", destination: "/lessons#schedule", permanent: true },
      { source: "/fees", destination: "/lessons#fees", permanent: true },
      { source: "/events", destination: "/calendar", permanent: true },
      { source: "/gallery", destination: "/students#pictures", permanent: true },
      { source: "/videos", destination: "/students#videos", permanent: true },
      { source: "/testimonials", destination: "/students#testimonials", permanent: true },
    ];
  },
};

export default nextConfig;
