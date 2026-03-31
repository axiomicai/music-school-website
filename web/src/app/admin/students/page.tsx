"use client";

import { useState } from "react";
import {
  Search,
  Download,
  Eye,
  Pencil,
  UserX,
  Users,
} from "lucide-react";

type StudentStatus = "Active" | "Paused" | "Trial" | "Completed";

interface Student {
  initial: string;
  name: string;
  email: string;
  phone: string;
  instrument: "Sitar" | "Sarod";
  level: string;
  startDate: string;
  status: StudentStatus;
  lastPayment: string;
}

const STUDENTS: Student[] = [
  {
    initial: "A",
    name: "Arjun M.",
    email: "arjun.m@email.com",
    phone: "(510) 555-0101",
    instrument: "Sitar",
    level: "Intermediate",
    startDate: "2023-03-15",
    status: "Active",
    lastPayment: "2026-03-01",
  },
  {
    initial: "P",
    name: "Priya S.",
    email: "priya.s@email.com",
    phone: "(408) 555-0202",
    instrument: "Sarod",
    level: "Beginner",
    startDate: "2025-09-10",
    status: "Active",
    lastPayment: "2026-03-01",
  },
  {
    initial: "M",
    name: "Mei C.",
    email: "mei.c@email.com",
    phone: "(650) 555-0303",
    instrument: "Sitar",
    level: "Advanced",
    startDate: "2021-06-01",
    status: "Active",
    lastPayment: "2026-01-15",
  },
  {
    initial: "D",
    name: "David L.",
    email: "david.l@email.com",
    phone: "(408) 555-0404",
    instrument: "Sarod",
    level: "Intermediate",
    startDate: "2024-01-20",
    status: "Paused",
    lastPayment: "2026-02-01",
  },
  {
    initial: "F",
    name: "Fatima R.",
    email: "fatima.r@email.com",
    phone: "(510) 555-0505",
    instrument: "Sitar",
    level: "Beginner",
    startDate: "2025-11-05",
    status: "Trial",
    lastPayment: "—",
  },
  {
    initial: "R",
    name: "Ravi K.",
    email: "ravi.k@email.com",
    phone: "(510) 555-0606",
    instrument: "Sitar",
    level: "Intermediate",
    startDate: "2022-08-12",
    status: "Active",
    lastPayment: "2026-03-01",
  },
  {
    initial: "S",
    name: "Sunita P.",
    email: "sunita.p@email.com",
    phone: "(510) 555-0707",
    instrument: "Sarod",
    level: "Advanced",
    startDate: "2020-02-28",
    status: "Completed",
    lastPayment: "2025-12-01",
  },
  {
    initial: "K",
    name: "Kiran J.",
    email: "kiran.j@email.com",
    phone: "(408) 555-0808",
    instrument: "Sitar",
    level: "Beginner",
    startDate: "2026-02-01",
    status: "Trial",
    lastPayment: "—",
  },
];

const STATUS_STYLES: Record<StudentStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Paused: "bg-yellow-100 text-yellow-700",
  Trial: "bg-blue-100 text-blue-700",
  Completed: "bg-gray-100 text-gray-500",
};

export default function StudentsPage() {
  const [search, setSearch] = useState("");

  const filtered = STUDENTS.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.instrument.toLowerCase().includes(q) ||
      s.level.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-maroon-dark">Students</h1>
          <p className="mt-1 text-sm text-maroon-dark/60">
            Manage all enrolled students
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-maroon-dark/20 bg-white px-4 py-2 text-sm font-medium text-maroon-dark hover:bg-ivory transition-colors"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-maroon-dark/40" />
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-maroon-dark/20 bg-white py-2 pl-10 pr-4 text-sm text-maroon-dark placeholder:text-maroon-dark/40 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-maroon-dark/10 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-maroon-dark/10 bg-ivory/50">
              <th className="px-4 py-3 font-semibold text-maroon-dark/70">Name</th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70 hidden md:table-cell">
                Email
              </th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70 hidden lg:table-cell">
                Phone
              </th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70">Instrument</th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70">Level</th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70 hidden lg:table-cell">
                Start Date
              </th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70">Status</th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70 hidden md:table-cell">
                Last Payment
              </th>
              <th className="px-4 py-3 font-semibold text-maroon-dark/70">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-maroon-dark/5">
            {filtered.map((student) => (
              <tr key={student.email} className="hover:bg-ivory/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-maroon-dark/10 text-xs font-bold text-maroon-dark">
                      {student.initial}
                    </div>
                    <span className="font-medium text-maroon-dark">
                      {student.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-maroon-dark/70 hidden md:table-cell">
                  {student.email}
                </td>
                <td className="px-4 py-3 text-maroon-dark/70 hidden lg:table-cell">
                  {student.phone}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${
                      student.instrument === "Sitar"
                        ? "bg-saffron/10 text-saffron-dark"
                        : "bg-teal/10 text-teal"
                    }`}
                  >
                    {student.instrument}
                  </span>
                </td>
                <td className="px-4 py-3 text-maroon-dark/70">{student.level}</td>
                <td className="px-4 py-3 text-maroon-dark/70 hidden lg:table-cell">
                  {student.startDate}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[student.status]}`}
                  >
                    {student.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-maroon-dark/70 hidden md:table-cell">
                  {student.lastPayment}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="View Details"
                      className="rounded p-1.5 text-maroon-dark/50 hover:bg-ivory hover:text-maroon-dark transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      title="Edit"
                      className="rounded p-1.5 text-maroon-dark/50 hover:bg-ivory hover:text-maroon-dark transition-colors"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      title="Mark Inactive"
                      className="rounded p-1.5 text-maroon-dark/50 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <UserX className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-12 text-center">
                  <Users className="mx-auto h-8 w-8 text-maroon-dark/20" />
                  <p className="mt-2 text-sm text-maroon-dark/40">
                    No students match your search.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-maroon-dark/40">
        Showing {filtered.length} of {STUDENTS.length} students
      </p>
    </div>
  );
}
