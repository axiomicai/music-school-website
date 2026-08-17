import type { Metadata } from "next";
import { EventsClient } from "./events-client";
import { getUpcomingEvents, getPastEvents } from "@/lib/queries/events";

export const metadata: Metadata = {
  title: "Calendar",
  description:
    "Upcoming recitals, concerts, and community gatherings at Path of Raga.",
};

export const revalidate = 60;

export default async function CalendarPage() {
  const [upcoming, past] = await Promise.all([
    getUpcomingEvents(),
    getPastEvents(),
  ]);
  return <EventsClient upcoming={upcoming} past={past} />;
}
