"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/teachers", label: "Teachers" },
  { href: "/students", label: "Students" },
  { href: "/lessons", label: "Lessons" },
  { href: "/instruments", label: "Instruments" },
  { href: "/calendar", label: "Calendar" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // The old nav gave no indication of where you were. Match the section, not
  // just the exact path, so /lessons#fees still lights up "Lessons".
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-md border-b border-ink/10">
      <nav className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10" aria-label="Main navigation">
        <div className="flex h-[68px] items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Path of Raga Home">
            <Image src="/images/logo.png" alt="" width={40} height={40} className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
            <span className="font-[family-name:var(--font-display)] text-[1.4rem] font-bold text-ink tracking-tight">
              Path of Raga
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[14px] transition-colors whitespace-nowrap",
                    active
                      ? "text-clay font-semibold"
                      : "text-ink-soft font-medium hover:text-ink"
                  )}
                >
                  {link.label}
                  {/* Underline marks the current section. */}
                  <span
                    className={cn(
                      "absolute left-3 right-3 -bottom-0.5 h-px bg-clay transition-transform duration-300 origin-left",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="press bg-clay hover:bg-clay-dark text-ivory px-5 py-2.5 rounded-sm text-[14px] font-semibold"
            >
              Begin your journey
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
