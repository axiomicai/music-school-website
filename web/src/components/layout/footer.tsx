import Link from "next/link";
import Image from "next/image";
import { Video, Camera, Globe, Mail, MapPin, Phone } from "lucide-react";
import { SCHOOL } from "@/lib/data/demo";

const FOOTER_LINKS = {
  explore: [
    { href: "/vision", label: "Our Vision" },
    { href: "/teacher", label: "Teacher Profile" },
    { href: "/approach", label: "Our Approach" },
    { href: "/students", label: "Student Community" },
  ],
  learn: [
    { href: "/schedule", label: "Class Schedule" },
    { href: "/enroll", label: "Enroll & Pay" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/videos", label: "Video Gallery" },
  ],
  connect: [
    { href: "/concerts", label: "Concerts" },
    { href: "/contact", label: "Contact Us" },
    { href: "/gallery", label: "Photo Gallery" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-maroon-dark text-ivory/90">
      {/* Tanpura divider */}
      <div className="tanpura-divider" />

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image src="/images/logo.svg" alt="" width={32} height={32} className="brightness-150" />
              <span className="font-[family-name:var(--font-display)] text-xl font-bold text-ivory tracking-wide">
                Kalpanik
              </span>
            </Link>
            <p className="text-ivory/70 text-sm leading-relaxed mb-4">
              {SCHOOL.description}
            </p>
            <div className="flex gap-3">
              <a
                href={SCHOOL.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-ivory/10 hover:bg-saffron/20 text-ivory/70 hover:text-saffron transition-colors"
                aria-label="YouTube"
              >
                <Video className="h-4 w-4" />
              </a>
              <a
                href={SCHOOL.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-ivory/10 hover:bg-saffron/20 text-ivory/70 hover:text-saffron transition-colors"
                aria-label="Camera"
              >
                <Camera className="h-4 w-4" />
              </a>
              <a
                href={SCHOOL.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-ivory/10 hover:bg-saffron/20 text-ivory/70 hover:text-saffron transition-colors"
                aria-label="Globe"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-gold mb-4">
              Explore
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-gold mb-4">
              Learn
            </h3>
            <ul className="space-y-2">
              {FOOTER_LINKS.learn.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/70 hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-gold mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-ivory/70">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-saffron/70" />
                {SCHOOL.address}
              </li>
              <li>
                <a
                  href={`tel:${SCHOOL.phone}`}
                  className="flex items-center gap-2 text-sm text-ivory/70 hover:text-saffron transition-colors"
                >
                  <Phone className="h-4 w-4 flex-shrink-0 text-saffron/70" />
                  {SCHOOL.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="flex items-center gap-2 text-sm text-ivory/70 hover:text-saffron transition-colors"
                >
                  <Mail className="h-4 w-4 flex-shrink-0 text-saffron/70" />
                  {SCHOOL.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-ivory/50">
            &copy; {new Date().getFullYear()} Kalpanik Music School. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-ivory/40">
              Powered by <span className="text-saffron/70">Axiomic-AI</span>
            </p>
            <Link href="/admin" className="text-xs text-ivory/30 hover:text-saffron transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
