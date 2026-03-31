import type { Metadata } from "next";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export const metadata: Metadata = {
  title: "Admin | Kalpanik Music School",
  description: "Kalpanik Music School administration panel",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-ivory">
      <AdminSidebar />
      <div className="md:pl-64">
        <main className="min-h-screen p-4 pt-16 md:p-8 md:pt-8">
          {children}
        </main>
      </div>
    </div>
  );
}
