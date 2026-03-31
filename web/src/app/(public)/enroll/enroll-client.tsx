"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Sparkles } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem, ScaleOnHover } from "@/components/shared/motion-wrapper";
import { PRICING_TIERS, DEMO_CLASS_SLOTS } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

export function EnrollClient() {
  const searchParams = useSearchParams();
  const preSelectedSlot = searchParams.get("slot");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    instrument: "Undecided" as "Sitar" | "Sarod" | "Undecided",
    experience: "",
    scheduleSlots: [] as string[],
    format: "Flexible" as "In-Person" | "Online" | "Flexible",
    hearAbout: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [planMessage, setPlanMessage] = useState("");

  useEffect(() => {
    if (preSelectedSlot) {
      setFormData((prev) => ({
        ...prev,
        scheduleSlots: prev.scheduleSlots.includes(preSelectedSlot)
          ? prev.scheduleSlots
          : [...prev.scheduleSlots, preSelectedSlot],
      }));
    }
  }, [preSelectedSlot]);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.experience) newErrors.experience = "Please select your experience level";
    return newErrors;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  }

  function handleChange(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function toggleSlot(slotId: string) {
    setFormData((prev) => ({
      ...prev,
      scheduleSlots: prev.scheduleSlots.includes(slotId)
        ? prev.scheduleSlots.filter((s) => s !== slotId)
        : [...prev.scheduleSlots, slotId],
    }));
  }

  if (submitted) {
    return (
      <SectionContainer bg="parchment">
        <div className="text-center py-20">
          <FadeIn>
            <div className="mx-auto w-16 h-16 rounded-full bg-saffron/10 flex items-center justify-center mb-6">
              <Check className="w-8 h-8 text-saffron" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-maroon mb-4">
              Enrollment Submitted
            </h2>
            <p className="text-maroon-dark/70 text-lg max-w-md mx-auto">
              Thank you, {formData.fullName}! We will review your enrollment and get back to you within 24 hours.
            </p>
          </FadeIn>
        </div>
      </SectionContainer>
    );
  }

  return (
    <>
      <SectionContainer bg="parchment">
        <SectionHeader
          title="Enroll & Pay"
          subtitle="Begin your journey into the timeless world of Indian classical music"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Enrollment Form */}
          <FadeIn direction="left">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-maroon-dark mb-1">
                  Full Name <span className="text-saffron">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors",
                    errors.fullName ? "border-red-400" : "border-gold/30"
                  )}
                  placeholder="Your full name"
                />
                {errors.fullName && <p className="mt-1 text-sm text-red-500">{errors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-maroon-dark mb-1">
                  Email <span className="text-saffron">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors",
                    errors.email ? "border-red-400" : "border-gold/30"
                  )}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-maroon-dark mb-1">
                  Phone <span className="text-saffron">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors",
                    errors.phone ? "border-red-400" : "border-gold/30"
                  )}
                  placeholder="(510) 555-0123"
                />
                {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
              </div>

              {/* Instrument Preference */}
              <fieldset>
                <legend className="block text-sm font-medium text-maroon-dark mb-2">Instrument Preference</legend>
                <div className="flex flex-wrap gap-4">
                  {(["Sitar", "Sarod", "Undecided"] as const).map((inst) => (
                    <label key={inst} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="instrument"
                        value={inst}
                        checked={formData.instrument === inst}
                        onChange={(e) => handleChange("instrument", e.target.value)}
                        className="w-4 h-4 accent-saffron"
                      />
                      <span className="text-sm text-maroon-dark">{inst}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Experience Level */}
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-maroon-dark mb-1">
                  Experience Level <span className="text-saffron">*</span>
                </label>
                <select
                  id="experience"
                  value={formData.experience}
                  onChange={(e) => handleChange("experience", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors",
                    errors.experience ? "border-red-400" : "border-gold/30",
                    !formData.experience && "text-maroon-dark/40"
                  )}
                >
                  <option value="" disabled>
                    Select your level
                  </option>
                  <option value="Complete Beginner">Complete Beginner</option>
                  <option value="Some Background">Some Background</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                {errors.experience && <p className="mt-1 text-sm text-red-500">{errors.experience}</p>}
              </div>

              {/* Preferred Schedule */}
              <fieldset>
                <legend className="block text-sm font-medium text-maroon-dark mb-2">
                  Preferred Schedule (select all that work)
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DEMO_CLASS_SLOTS.map((slot) => {
                    const isFull = slot.enrolled >= slot.maxStudents;
                    return (
                      <label
                        key={slot.id}
                        className={cn(
                          "flex items-center gap-3 rounded-lg border px-3 py-2.5 cursor-pointer transition-colors",
                          formData.scheduleSlots.includes(slot.id)
                            ? "border-saffron bg-saffron/5"
                            : "border-gold/20 hover:border-gold/40",
                          isFull && "opacity-50 cursor-not-allowed"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={formData.scheduleSlots.includes(slot.id)}
                          onChange={() => !isFull && toggleSlot(slot.id)}
                          disabled={isFull}
                          className="w-4 h-4 accent-saffron"
                        />
                        <div className="text-sm">
                          <span className="font-medium text-maroon-dark">
                            {slot.day} {slot.time}
                          </span>
                          <span className="text-maroon-dark/60 ml-1">
                            &middot; {slot.instrument} &middot; {slot.level} &middot; {slot.format}
                          </span>
                          {isFull && <span className="text-red-500 ml-1 text-xs">(Full)</span>}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Format Preference */}
              <fieldset>
                <legend className="block text-sm font-medium text-maroon-dark mb-2">Format Preference</legend>
                <div className="flex flex-wrap gap-4">
                  {(["In-Person", "Online", "Flexible"] as const).map((fmt) => (
                    <label key={fmt} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="format"
                        value={fmt}
                        checked={formData.format === fmt}
                        onChange={(e) => handleChange("format", e.target.value as typeof formData.format)}
                        className="w-4 h-4 accent-saffron"
                      />
                      <span className="text-sm text-maroon-dark">{fmt}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* How did you hear about us */}
              <div>
                <label htmlFor="hearAbout" className="block text-sm font-medium text-maroon-dark mb-1">
                  How did you hear about us?
                </label>
                <select
                  id="hearAbout"
                  value={formData.hearAbout}
                  onChange={(e) => handleChange("hearAbout", e.target.value)}
                  className="w-full rounded-lg border border-gold/30 bg-white px-4 py-3 text-maroon-dark focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors"
                >
                  <option value="">Select an option</option>
                  <option value="Google">Google</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Friend">Friend</option>
                  <option value="Event">Event</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-maroon-dark mb-1">
                  Message / Questions
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className="w-full rounded-lg border border-gold/30 bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors resize-none"
                  placeholder="Any questions or special requests..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-saffron px-6 py-3.5 text-white font-semibold hover:bg-saffron-dark transition-colors focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2"
              >
                Submit Enrollment
              </button>
            </form>
          </FadeIn>

          {/* Right: Pricing Tiers */}
          <FadeIn direction="right">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-maroon mb-6">
              Pricing Plans
            </h3>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRICING_TIERS.map((tier) => (
                <StaggerItem key={tier.name}>
                  <ScaleOnHover>
                    <div
                      className={cn(
                        "relative rounded-xl border bg-white p-5 flex flex-col h-full",
                        tier.highlighted
                          ? "border-saffron border-2 shadow-lg shadow-saffron/10"
                          : "border-gold/20"
                      )}
                    >
                      {tier.highlighted && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-white">
                            <Sparkles className="w-3 h-3" />
                            Most Popular
                          </span>
                        </div>
                      )}

                      <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-maroon">
                        {tier.name}
                      </h4>

                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-maroon-dark">${tier.price}</span>
                        {tier.period && (
                          <span className="text-sm text-maroon-dark/60">{tier.period}</span>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-maroon-dark/70">{tier.description}</p>

                      <ul className="mt-4 space-y-2 flex-1">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-sm text-maroon-dark/80">
                            <Check className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => {
                          setPlanMessage(tier.name);
                          setTimeout(() => setPlanMessage(""), 3000);
                        }}
                        className={cn(
                          "mt-4 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2",
                          tier.highlighted
                            ? "bg-saffron text-white hover:bg-saffron-dark"
                            : "border border-saffron text-saffron hover:bg-saffron/5"
                        )}
                      >
                        Select Plan
                      </button>
                    </div>
                  </ScaleOnHover>
                </StaggerItem>
              ))}
            </StaggerContainer>

            {planMessage && (
              <div className="mt-4 rounded-lg bg-teal/10 border border-teal/20 px-4 py-3 text-sm text-teal">
                Online payments for <strong>{planMessage}</strong> coming soon. Please submit your enrollment above and we will follow up with payment details.
              </div>
            )}
          </FadeIn>
        </div>
      </SectionContainer>
    </>
  );
}
