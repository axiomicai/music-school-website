"use client";

import { useState } from "react";
import { FileText, Save, Globe, Check } from "lucide-react";
import { SCHOOL, TEACHER } from "@/lib/data/demo";

const PAGES = ["Home", "Vision", "Teacher", "Approach", "Schedule", "Testimonials"] as const;
type PageName = (typeof PAGES)[number];

interface ContentBlock {
  label: string;
  type: "input" | "textarea";
  value: string;
}

const PAGE_CONTENT: Record<PageName, ContentBlock[]> = {
  Home: [
    { label: "Hero Tagline", type: "input", value: SCHOOL.tagline },
    {
      label: "Hero Description",
      type: "textarea",
      value: SCHOOL.description,
    },
    {
      label: "CTA Button Text",
      type: "input",
      value: "Book a Trial Lesson",
    },
  ],
  Vision: [
    {
      label: "Page Title",
      type: "input",
      value: "Our Vision",
    },
    {
      label: "Vision Statement",
      type: "textarea",
      value: "To preserve and transmit the living heritage of Hindustani classical music through the authentic guru-shishya tradition, making this profound art form accessible to the Bay Area community.",
    },
  ],
  Teacher: [
    {
      label: "Teacher Name",
      type: "input",
      value: TEACHER.name,
    },
    { label: "Title", type: "input", value: TEACHER.title },
    {
      label: "Bio Paragraph 1",
      type: "textarea",
      value: TEACHER.bio[0],
    },
    {
      label: "Bio Paragraph 2",
      type: "textarea",
      value: TEACHER.bio[1],
    },
  ],
  Approach: [
    {
      label: "Page Title",
      type: "input",
      value: "The Kalpanik Approach",
    },
    {
      label: "Approach Description",
      type: "textarea",
      value: "Our curriculum blends the rigor of traditional talim with modern pedagogical insight, guiding each student through a structured journey from Shruti to Performance.",
    },
  ],
  Schedule: [
    {
      label: "Schedule Header",
      type: "input",
      value: "Class Schedule",
    },
    {
      label: "Schedule Note",
      type: "textarea",
      value: "Classes are offered both in-person at our Fremont studio and online via video call. All times are Pacific Time.",
    },
  ],
  Testimonials: [
    {
      label: "Section Title",
      type: "input",
      value: "Student Voices",
    },
    {
      label: "Section Subtitle",
      type: "textarea",
      value: "Hear from students who have walked the path of raga with us.",
    },
  ],
};

export default function ContentPage() {
  const [selectedPage, setSelectedPage] = useState<PageName>("Home");
  const [saved, setSaved] = useState(false);
  const blocks = PAGE_CONTENT[selectedPage];

  function handleSave(type: "draft" | "publish") {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-maroon-dark">Content Manager</h1>
        <p className="mt-1 text-sm text-maroon-dark/60">
          Edit page content across the public site
        </p>
      </div>

      {/* Toast */}
      {saved && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm text-white shadow-lg">
          <Check className="h-4 w-4" />
          Changes saved (demo mode)
        </div>
      )}

      {/* Page selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <label
            htmlFor="page-select"
            className="text-sm font-medium text-maroon-dark/70"
          >
            Page:
          </label>
          <select
            id="page-select"
            value={selectedPage}
            onChange={(e) => setSelectedPage(e.target.value as PageName)}
            className="rounded-lg border border-maroon-dark/20 bg-white px-3 py-2 text-sm text-maroon-dark focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
          >
            {PAGES.map((page) => (
              <option key={page} value={page}>
                {page}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => handleSave("draft")}
            className="inline-flex items-center gap-2 rounded-lg border border-maroon-dark/20 bg-white px-4 py-2 text-sm font-medium text-maroon-dark hover:bg-ivory transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSave("publish")}
            className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2 text-sm font-medium text-white hover:bg-saffron-dark transition-colors"
          >
            <Globe className="h-4 w-4" />
            Publish
          </button>
        </div>
      </div>

      {/* Content blocks */}
      <div className="rounded-xl border border-maroon-dark/10 bg-white shadow-sm divide-y divide-maroon-dark/5">
        {blocks.map((block, i) => (
          <div key={i} className="p-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-maroon-dark/50">
              {block.label}
            </label>
            {block.type === "input" ? (
              <input
                type="text"
                defaultValue={block.value}
                className="w-full rounded-lg border border-maroon-dark/15 bg-ivory/50 px-3 py-2 text-sm text-maroon-dark focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            ) : (
              <textarea
                rows={4}
                defaultValue={block.value}
                className="w-full rounded-lg border border-maroon-dark/15 bg-ivory/50 px-3 py-2 text-sm text-maroon-dark focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron resize-y"
              />
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-maroon-dark/40">
        <FileText className="inline h-3 w-3 mr-1" />
        Content changes are demo-only and will not persist.
      </p>
    </div>
  );
}
