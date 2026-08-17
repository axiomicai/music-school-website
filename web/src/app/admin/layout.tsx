import type { Metadata } from "next";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata: Metadata = {
  // The root layout already applies a "%s | Path of Raga" template, so this
  // must be the bare word — "Admin | Path of Raga" rendered the suffix twice.
  title: "Admin",
  description: "Path of Raga administration panel",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demo = !isSupabaseConfigured();
  return (
    <div className="min-h-screen bg-ivory">
      <AdminSidebar />
      <div className="md:pl-64">
        {demo && (
          <div className="bg-gold/15 border-b border-gold/40 px-4 py-2.5 text-center text-xs font-medium text-gold-dark md:px-8">
            Demo mode — Supabase is not connected, so changes here are{" "}
            <strong>not saved</strong>. Connect a Supabase project to go live.
          </div>
        )}
        <main className="min-h-screen p-4 pt-16 md:p-8 md:pt-8">{children}</main>
      </div>
    </div>
  );
}
