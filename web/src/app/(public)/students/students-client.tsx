"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Users, Globe, Calendar, Music } from "lucide-react";
import { SectionContainer, SectionHeader } from "@/components/shared/section-container";
import { FadeIn, StaggerContainer, StaggerItem, ScaleOnHover } from "@/components/shared/motion-wrapper";
import { DiversityChart } from "@/components/shared/diversity-chart";
import { cn } from "@/lib/utils";

interface Student {
  initial: string;
  instrument: string;
  level: string;
  city: string;
  years: number;
}

interface Testimonial {
  name: string;
  instrument: string;
  level: string;
  city: string;
  years: number;
  quote: string;
  rating: number;
}

interface CommunityStats {
  countries: number;
  ageGroups: string;
  yearsExperience: string;
  activeStudents: number;
}

const SPOTLIGHT_STORIES = [
  "A software engineer in Fremont who found stillness through Raga Yaman after years of searching for a creative outlet beyond code.",
  "A retired teacher from Palo Alto who began learning sarod at 62, proving that the journey of music knows no age.",
  "A high school student from San Jose balancing AP exams and alaap practice, discovering discipline through both.",
  "A family of three from Milpitas who take lessons together, weaving Indian classical music into their weekly rhythm.",
];

export function StudentsClient({
  students,
  testimonials,
  stats,
}: {
  students: Student[];
  testimonials: Testimonial[];
  stats: CommunityStats;
}) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpotlightIndex((prev) => (prev + 1) % SPOTLIGHT_STORIES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const statItems = [
    { icon: Globe, label: "Countries Represented", value: `${stats.countries}` },
    { icon: Users, label: "Age Range", value: stats.ageGroups },
    { icon: Calendar, label: "Years of Experience", value: stats.yearsExperience },
    { icon: Music, label: "Active Students", value: `${stats.activeStudents}` },
  ];

  return (
    <>
      {/* Community Snapshot Banner */}
      <SectionContainer bg="maroon">
        <FadeIn>
          <div className="text-center">
            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl lg:text-6xl font-bold text-saffron mb-4">
              Our Students
            </h1>
            <p className="text-lg md:text-xl text-ivory/80 max-w-3xl mx-auto">
              Our students span{" "}
              <span className="text-gold font-semibold">{stats.countries} countries</span>,{" "}
              ages{" "}
              <span className="text-gold font-semibold">{stats.ageGroups}</span>,{" "}
              and{" "}
              <span className="text-gold font-semibold">{stats.yearsExperience} years</span>{" "}
              of experience
            </p>
          </div>
        </FadeIn>
        <FadeIn delay={0.3}>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {statItems.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-gold/20"
              >
                <stat.icon className="h-6 w-6 text-gold mx-auto mb-2" />
                <p className="text-2xl md:text-3xl font-bold text-saffron font-[family-name:var(--font-display)]">
                  {stat.value}
                </p>
                <p className="text-sm text-ivory/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Student Profile Grid */}
      <SectionContainer bg="ivory" withDivider>
        <SectionHeader
          title="Student Profiles"
          subtitle="Anonymous snapshots of our diverse learning community"
        />
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {students.map((student, index) => (
            <StaggerItem key={index}>
              <ScaleOnHover>
                <div className="p-6 rounded-2xl bg-white border border-gold/15 shadow-sm hover:shadow-md transition-shadow">
                  {/* Initial avatar */}
                  <div className="w-16 h-16 rounded-full bg-maroon flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-ivory font-[family-name:var(--font-display)]">
                      {student.initial}
                    </span>
                  </div>
                  {/* Details */}
                  <div className="text-center space-y-1.5">
                    <span
                      className={cn(
                        "inline-block px-3 py-0.5 rounded-full text-xs font-semibold text-white",
                        student.instrument === "Sitar" ? "bg-saffron" : "bg-teal"
                      )}
                    >
                      {student.instrument}
                    </span>
                    <p className="text-sm font-medium text-maroon">{student.level}</p>
                    <p className="text-xs text-maroon-dark/60">{student.city}</p>
                    <p className="text-xs text-maroon-dark/50">
                      {student.years} {student.years === 1 ? "year" : "years"} studying
                    </p>
                  </div>
                </div>
              </ScaleOnHover>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </SectionContainer>

      {/* Student Spotlight */}
      <SectionContainer bg="parchment" withDivider>
        <SectionHeader
          title="Student Spotlight"
          subtitle="Anonymous stories from our community"
        />
        <FadeIn>
          <div className="max-w-2xl mx-auto">
            <div className="relative p-8 md:p-10 rounded-2xl bg-white border border-gold/20 shadow-sm">
              <div className="absolute top-4 left-6 text-6xl text-saffron/20 font-[family-name:var(--font-display)] leading-none select-none">
                &ldquo;
              </div>
              <p
                key={spotlightIndex}
                className="relative text-lg md:text-xl text-maroon-dark italic font-[family-name:var(--font-display)] leading-relaxed"
              >
                {SPOTLIGHT_STORIES[spotlightIndex]}
              </p>
              {/* Dots indicator */}
              <div className="flex justify-center gap-2 mt-6">
                {SPOTLIGHT_STORIES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSpotlightIndex(i)}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all",
                      i === spotlightIndex
                        ? "bg-saffron scale-110"
                        : "bg-gold/30 hover:bg-gold/50"
                    )}
                    aria-label={`View story ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </SectionContainer>

      {/* Diversity Visualization */}
      <SectionContainer bg="white" withDivider>
        <SectionHeader
          title="A Diverse Community"
          subtitle="Aggregate data showing the breadth of our student body"
        />
        <FadeIn>
          <DiversityChart />
        </FadeIn>
      </SectionContainer>

      {/* Join CTA */}
      <SectionContainer bg="maroon" withDivider>
        <FadeIn>
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold text-saffron mb-4">
              Join This Community
            </h2>
            <p className="text-ivory/80 text-lg max-w-xl mx-auto mb-8">
              Become part of a growing family of musicians preserving and celebrating the
              Indian classical tradition in the Bay Area.
            </p>
            <Link
              href="/enroll"
              className="inline-flex items-center justify-center rounded-lg bg-saffron px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-colors hover:bg-saffron-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-saffron"
            >
              Begin Your Journey
            </Link>
          </div>
        </FadeIn>
      </SectionContainer>
    </>
  );
}
