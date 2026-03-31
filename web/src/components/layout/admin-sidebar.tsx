"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  Video,
  MessageSquareQuote,
  CreditCard,
  Mail,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: Users },
  { label: "Schedule", href: "/admin/schedule", icon: Calendar },
  { label: "Content", href: "/admin/content", icon: FileText },
  { label: "Videos", href: "/admin/videos", icon: Video },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Email", href: "/admin/email", icon: Mail },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/10">
        <Image src="/images/logo.svg" alt="" width={28} height={28} className="brightness-150" />
        <span className="text-lg font-semibold text-ivory tracking-wide">
          Kalpanik Admin
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-saffron/20 text-saffron"
                  : "text-ivory/70 hover:bg-white/5 hover:text-ivory"
              )}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 px-4 py-4 space-y-3">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ivory/70 hover:bg-white/5 hover:text-ivory transition-colors"
        >
          <ExternalLink className="h-4 w-4 flex-shrink-0" />
          View Website
        </Link>
        <p className="px-3 text-xs text-ivory/40">Powered by <span className="text-saffron/60">Axiomic-AI</span></p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-lg bg-maroon-dark p-2 text-ivory shadow-lg md:hidden"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile slide-out */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-maroon-dark transform transition-transform duration-200 ease-in-out md:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 text-ivory/70 hover:text-ivory"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
        {sidebarContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-maroon-dark">
        {sidebarContent}
      </aside>
    </>
  );
}
