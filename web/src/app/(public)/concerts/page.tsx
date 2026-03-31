import type { Metadata } from "next";
import { ConcertsClient } from "./concerts-client";

export const metadata: Metadata = {
  title: "Concerts & Performances",
};

export default function ConcertsPage() {
  return <ConcertsClient />;
}
