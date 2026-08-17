"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Video, Camera, Globe, Check, Clock } from "lucide-react";
import { SectionContainer } from "@/components/shared/section-container";
import { PageBanner } from "@/components/shared/page-banner";
import { FadeIn } from "@/components/shared/motion-wrapper";
import { SCHOOL } from "@/lib/data/demo";
import { cn } from "@/lib/utils";

export function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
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

  return (
    <>
      {/* This page previously had no h1 at all — only a section h2. */}
      <PageBanner
        image="contact"
        eyebrow="Get in touch"
        title="Contact us"
        subtitle="We would love to hear from you. Reach out with any questions about lessons, enrolment, or events."
        align="left"
      />
      <SectionContainer bg="parchment">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left: Contact Form */}
        <FadeIn direction="left">
          {submitted ? (
            <div className="rounded-xl border border-gold/20 bg-white p-8 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-saffron/10 flex items-center justify-center mb-4">
                <Check className="w-7 h-7 text-saffron" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-maroon mb-2">
                Message Sent
              </h3>
              <p className="text-maroon-dark/70">
                Thank you, {formData.name}! We will get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-maroon-dark mb-1">
                  Name <span className="text-saffron">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors",
                    errors.name ? "border-red-400" : "border-gold/30"
                  )}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contactEmail" className="block text-sm font-medium text-maroon-dark mb-1">
                  Email <span className="text-saffron">*</span>
                </label>
                <input
                  id="contactEmail"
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

              {/* Subject */}
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-maroon-dark mb-1">
                  Subject
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  className="w-full rounded-lg border border-gold/30 bg-white px-4 py-3 text-maroon-dark focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors"
                >
                  <option value="">Select a topic</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Schedule Question">Schedule Question</option>
                  <option value="Enrollment">Enrollment</option>
                  <option value="Trial Lesson">Trial Lesson</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contactMessage" className="block text-sm font-medium text-maroon-dark mb-1">
                  Message <span className="text-saffron">*</span>
                </label>
                <textarea
                  id="contactMessage"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className={cn(
                    "w-full rounded-lg border bg-white px-4 py-3 text-maroon-dark placeholder:text-maroon-dark/40 focus:outline-none focus:ring-2 focus:ring-saffron/50 focus:border-saffron transition-colors resize-none",
                    errors.message ? "border-red-400" : "border-gold/30"
                  )}
                  placeholder="How can we help?"
                />
                {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-saffron px-6 py-3.5 text-white font-semibold hover:bg-saffron-dark transition-colors focus:outline-none focus:ring-2 focus:ring-saffron focus:ring-offset-2"
              >
                Send Message
              </button>

              <p className="flex items-center gap-2 text-sm text-maroon-dark/60">
                <Clock className="w-4 h-4" />
                We typically respond within 24 hours
              </p>
            </form>
          )}
        </FadeIn>

        {/* Right: Contact Info + Map */}
        <FadeIn direction="right">
          <div className="space-y-8">
            {/* Map Placeholder */}
            <div className="rounded-xl border border-gold/20 bg-white overflow-hidden">
              <div className="aspect-[4/3] bg-ivory-dark flex flex-col items-center justify-center gap-3 text-maroon-dark/50">
                <MapPin className="w-10 h-10 text-saffron/60" />
                <p className="text-sm font-medium text-maroon-dark/70">{SCHOOL.address}</p>
                <p className="text-xs text-maroon-dark/40">Map integration coming soon</p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon">
                Get in Touch
              </h3>

              <div className="space-y-3">
                <a
                  href={`tel:${SCHOOL.phone}`}
                  className="flex items-center gap-3 rounded-lg border border-gold/20 bg-white px-4 py-3 text-maroon-dark hover:border-saffron/30 transition-colors"
                >
                  <Phone className="w-5 h-5 text-saffron" />
                  <span className="text-sm">{SCHOOL.phone}</span>
                </a>

                <a
                  href={`mailto:${SCHOOL.email}`}
                  className="flex items-center gap-3 rounded-lg border border-gold/20 bg-white px-4 py-3 text-maroon-dark hover:border-saffron/30 transition-colors"
                >
                  <Mail className="w-5 h-5 text-saffron" />
                  <span className="text-sm">{SCHOOL.email}</span>
                </a>

                <div className="flex items-center gap-3 rounded-lg border border-gold/20 bg-white px-4 py-3 text-maroon-dark">
                  <MapPin className="w-5 h-5 text-saffron" />
                  <span className="text-sm">{SCHOOL.address}</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-maroon">
                Follow Us
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SCHOOL.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-gold/20 bg-white px-4 py-2.5 text-sm text-maroon-dark hover:border-saffron/30 transition-colors"
                  aria-label="YouTube"
                >
                  <Video className="w-5 h-5 text-saffron" />
                  YouTube
                </a>
                <a
                  href={SCHOOL.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-gold/20 bg-white px-4 py-2.5 text-sm text-maroon-dark hover:border-saffron/30 transition-colors"
                  aria-label="Camera"
                >
                  <Camera className="w-5 h-5 text-saffron" />
                  Camera
                </a>
                <a
                  href={SCHOOL.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-gold/20 bg-white px-4 py-2.5 text-sm text-maroon-dark hover:border-saffron/30 transition-colors"
                  aria-label="Globe"
                >
                  <Globe className="w-5 h-5 text-saffron" />
                  Globe
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
      </SectionContainer>
    </>
  );
}
