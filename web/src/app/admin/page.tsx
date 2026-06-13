import Link from "next/link";
import { ImageIcon, Video, Wallet, CalendarDays, ArrowRight } from "lucide-react";

const MODULES = [
  {
    href: "/admin/photos",
    label: "Manage Photos",
    description: "Upload and remove photos for the gallery and student montage.",
    icon: ImageIcon,
    accent: "bg-saffron/10 text-saffron",
  },
  {
    href: "/admin/videos",
    label: "Add Video Link",
    description: "Paste a YouTube or Vimeo link — the thumbnail is fetched for you.",
    icon: Video,
    accent: "bg-teal/10 text-teal",
  },
  {
    href: "/admin/fees",
    label: "Update Fees",
    description: "Edit lesson rates and your financial-aid / work-trade note.",
    icon: Wallet,
    accent: "bg-gold/15 text-gold-dark",
  },
  {
    href: "/admin/events",
    label: "Manage Events",
    description: "Add upcoming events. Past ones archive themselves automatically.",
    icon: CalendarDays,
    accent: "bg-maroon/10 text-maroon",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-maroon-dark">
          Welcome back
        </h1>
        <p className="mt-1 text-sm text-maroon-dark/60">
          Choose what you&apos;d like to update. Everything else on the site stays
          exactly as designed.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {MODULES.map((m) => {
          const Icon = m.icon;
          return (
            <Link
              key={m.href}
              href={m.href}
              className="group flex flex-col rounded-2xl border border-maroon-dark/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-saffron/40 hover:shadow-md"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${m.accent}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon-dark">
                {m.label}
              </h2>
              <p className="mt-1.5 flex-1 text-sm text-maroon-dark/60">
                {m.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-saffron">
                Open
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
