import { MessageSquareQuote, Clock } from "lucide-react";

export default function TestimonialsPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="rounded-2xl border border-maroon-dark/10 bg-white p-12 shadow-sm max-w-md">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-saffron/10">
          <MessageSquareQuote className="h-7 w-7 text-saffron" />
        </div>
        <h1 className="text-xl font-bold text-maroon-dark">
          Testimonials Manager
        </h1>
        <p className="mt-3 text-sm text-maroon-dark/60 leading-relaxed">
          Review, approve, and curate student testimonials. Manage which
          testimonials appear on the public site, request new testimonials via
          email, and track submission status.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold-dark">
          <Clock className="h-3.5 w-3.5" />
          Coming in Phase 2
        </div>
      </div>
    </div>
  );
}
