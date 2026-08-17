import { z } from "zod";

// Zod schemas validating admin mutation payloads (parsed in route handlers).

export const photoCreateSchema = z.object({
  storagePath: z.string().min(1),
  altText: z.string().min(1, "Alt text is required").max(300),
  caption: z.string().max(500).optional().nullable(),
  category: z.enum(["Student", "Event", "General"]).default("General"),
  sortOrder: z.number().int().optional(),
});
export type PhotoCreateInput = z.infer<typeof photoCreateSchema>;

/** Re-categorising an existing photo, e.g. moving it into the hero carousel. */
export const photoUpdateSchema = z.object({
  category: z.enum(["Student", "Event", "General"]),
});
export type PhotoUpdateInput = z.infer<typeof photoUpdateSchema>;

/** Admin edits an instrument write-up; slug, name and image are not editable. */
export const instrumentUpdateSchema = z.object({
  tagline: z.string().max(300),
  description: z.string().max(20000),
  history: z.string().max(20000),
});
export type InstrumentUpdateInput = z.infer<typeof instrumentUpdateSchema>;

export const videoCreateSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  url: z.string().url("Must be a valid URL"),
  category: z.enum(["Teacher", "Student"]),
});
export type VideoCreateInput = z.infer<typeof videoCreateSchema>;

export const feesUpdateSchema = z.object({
  hourlyRate: z.number().min(0).max(100000),
  halfHourlyRate: z.number().min(0).max(100000),
  policyText: z.string().max(5000),
});
export type FeesUpdateInput = z.infer<typeof feesUpdateSchema>;

export const eventCreateSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  startsAt: z.string().datetime({ offset: true }).or(z.string().min(1)),
  location: z.string().min(1, "Location is required").max(500),
  description: z.string().max(5000).optional().nullable(),
});
export type EventCreateInput = z.infer<typeof eventCreateSchema>;

export const eventUpdateSchema = eventCreateSchema;
export type EventUpdateInput = z.infer<typeof eventUpdateSchema>;
