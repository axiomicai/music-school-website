import type { Metadata } from "next";
import { Suspense } from "react";
import { EnrollClient } from "./enroll-client";

export const metadata: Metadata = {
  title: "Enroll & Pay",
};

export default function EnrollPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-maroon/50">Loading enrollment form...</div>}>
      <EnrollClient />
    </Suspense>
  );
}
