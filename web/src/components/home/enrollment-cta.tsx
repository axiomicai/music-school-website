import Link from "next/link";

export function EnrollmentCTA() {
  return (
    <>
      <div className="tanpura-divider" />
      <section
        className="relative py-20 md:py-24 overflow-hidden"
        aria-label="Enrollment call to action"
      >
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/cta-bg.svg')" }} />
        <div className="absolute inset-0 bg-ivory/85" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-bold text-maroon">
            Ready to begin your raga journey?
          </h2>
          <p className="mt-4 text-lg text-maroon-dark/70 max-w-xl mx-auto">
            Whether you are picking up the sitar for the first time or deepening
            years of practice, Path of Raga has a place for you.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-saffron px-8 py-3 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
              aria-label="Enroll now"
            >
              Enroll Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border-2 border-maroon px-8 py-3 text-base font-semibold text-maroon transition-colors hover:bg-maroon/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
              aria-label="Contact us"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
