"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/vision", label: "Vision" },
  { href: "/teacher", label: "Teacher" },
  { href: "/approach", label: "Approach" },
  { href: "/schedule", label: "Schedule" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/videos", label: "Videos" },
  { href: "/fees", label: "Fees" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-gold/20">
      <nav className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="Path of Raga Home">
            <Image src="/images/logo.png" alt="Path of Raga" width={40} height={40} className="h-10 w-10 group-hover:scale-105 transition-transform" />
            <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-maroon tracking-wide">
              Path of Raga
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-2.5 py-2 text-[13px] font-medium text-maroon-dark hover:text-saffron transition-colors rounded-md hover:bg-saffron/5 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="bg-saffron hover:bg-saffron-dark text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Begin Your Journey
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 text-maroon hover:text-saffron transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            mobileOpen ? "max-h-[500px] pb-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2.5 text-base font-medium text-maroon-dark hover:text-saffron hover:bg-saffron/5 rounded-md transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 bg-saffron hover:bg-saffron-dark text-white px-5 py-2.5 rounded-lg text-base font-semibold transition-colors text-center"
              onClick={() => setMobileOpen(false)}
            >
              Begin Your Journey
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
