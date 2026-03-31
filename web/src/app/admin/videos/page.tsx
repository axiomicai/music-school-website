import { Video, Clock } from "lucide-react";

export default function VideosPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-12 shadow-sm max-w-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-saffron/10">
          <Video className="h-7 w-7 text-saffron" />
        </div>
        <h1 className="text-xl font-bold text-maroon-dark">Video Manager</h1>
        <p className="mt-3 text-sm text-maroon-dark/60 leading-relaxed">
          Upload, organize, and manage lesson previews, performance recordings,
          and concert highlights. Link YouTube videos and manage featured content
          for the public gallery.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold-dark">
          <Clock className="h-3.5 w-3.5" />
          Coming in Phase 2
        </div>
      </div>
    </div>
  );
}
